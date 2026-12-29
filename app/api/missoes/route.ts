import { hoje } from "@/lib/ferramentas";
import { LIMITE } from "@/lib/missoes";
import { abrirAnalise, db, ok } from "@/lib/servidor";

export async function POST(req: Request) {
  const c = await req.json().catch(() => null);
  if (![0, 1, 2].includes(c?.r) || !Number.isInteger(c?.n)) return Response.json({ erro: "Resposta inválida" }, { status: 400 });
  const a = await abrirAnalise(c.id);
  if (!a || a.analise.teste !== "relacao") return Response.json({ erro: "Sem acesso" }, { status: 403 });
  const feitas = a.analise.missoes, dia = hoje();
  // Uma por dia, na ordem, dentro do limite do plano. `n` evita contar a mesma missão duas vezes.
  if (c.n !== feitas.length || feitas.length >= LIMITE[a.plano] || feitas.at(-1)?.dia === dia) return Response.json({ erro: "Missão indisponível" }, { status: 409 });
  await ok(db().from("da_analises").update({ missoes: [...feitas, { r: c.r, dia }] }).eq("id", a.analise.id));
  return Response.json({ ok: true });
}
