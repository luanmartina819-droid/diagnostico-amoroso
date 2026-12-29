import { notasValidas } from "@/lib/relacao";
import { abrirAnalise, db, ok } from "@/lib/servidor";

export async function POST(req: Request) {
  const corpo = await req.json().catch(() => null);
  const notas = notasValidas(corpo?.notas);
  if (!notas) return Response.json({ erro: "Anotações inválidas" }, { status: 400 });
  const a = await abrirAnalise(corpo.id);
  if (!a || a.plano !== "premium" || a.analise.teste !== "relacao") return Response.json({ erro: "Sem acesso" }, { status: 403 });
  await ok(db().from("da_analises").update({ anotacoes: notas }).eq("id", a.analise.id));
  return Response.json({ ok: true });
}
