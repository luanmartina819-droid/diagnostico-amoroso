import { acessoDe, db, enviarLink, limpaEmail } from "@/lib/servidor";

export async function POST(req: Request) {
  const email = limpaEmail((await req.json().catch(() => null))?.email);
  if (!email) return Response.json({ erro: "E-mail inválido" }, { status: 400 });
  // A resposta é sempre igual, para ninguém descobrir quem comprou.
  try {
    if ((await acessoDe(email)).plano) {
      const { count } = await db().from("da_links_acesso").select("hash", { count: "exact", head: true })
        .eq("email", email).gt("criado_em", new Date(Date.now() - 15 * 60000).toISOString());
      if ((count ?? 0) < 4) await enviarLink(email, 30);
    }
  } catch (e) { console.error("entrar:", e); }
  return Response.json({ ok: true });
}
