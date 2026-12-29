import { after } from "next/server";
import { assinaturaValida } from "@/lib/cakto";
import type { Plano } from "@/lib/config";
import { db, ehId, enviarLink, env, limpaEmail, ok } from "@/lib/servidor";

type Pedido = { id?: string; callback?: string; customer?: { email?: string }; offer?: { id?: string } };

export async function POST(req: Request) {
  const bruto = await req.text();
  if (!assinaturaValida(bruto, req.headers.get("x-cakto-timestamp"), req.headers.get("x-cakto-signature"), env("CAKTO_WEBHOOK_SECRET")))
    return new Response("Assinatura inválida", { status: 401 });

  const { event, data, callback } = JSON.parse(bruto) as { event: string; data: Pedido | Pedido[]; callback?: string };
  for (const p of Array.isArray(data) ? data : [data]) {
    const email = limpaEmail(p?.customer?.email);
    const plano: Plano | null = p?.offer?.id === env("CAKTO_OFERTA_PREMIUM") ? "premium" : p?.offer?.id === env("CAKTO_OFERTA_BASICO") ? "basico" : null;
    if (!p?.id || !email || !plano) { console.warn("Cakto: evento ignorado", event, p?.id, p?.offer?.id); continue; }

    if (event === "purchase_approved") {
      const codigo = p.callback ?? callback;
      // ignoreDuplicates: reenvio não repete a liberação nem desfaz um reembolso
      const novo = await ok(db().from("da_pedidos").upsert({ id: p.id, email, plano, status: "pago", codigo: ehId(codigo) ? codigo : null }, { onConflict: "id", ignoreDuplicates: true }).select("id"));
      if (!novo?.length) continue;
      after(() => enviarLink(email, 7 * 1440).catch((e) => console.error("Cakto: e-mail falhou", p.id, e)));
    } else if (event === "refund" || event === "chargeback") {
      await ok(db().from("da_pedidos").upsert({ id: p.id, email, plano, status: "cancelado" }, { onConflict: "id" }));
    }
  }
  return Response.json({ ok: true });
}
