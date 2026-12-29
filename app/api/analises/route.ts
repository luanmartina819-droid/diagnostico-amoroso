import { ehTeste, respostasValidas } from "@/lib/testes";
import { cliente, db, lembrarAnalise, ok } from "@/lib/servidor";

export async function POST(req: Request) {
  const c = await cliente();
  if (!c || c.livres <= 0) return Response.json({ erro: "Sem acesso" }, { status: 403 });
  const corpo = await req.json().catch(() => null);
  if (!ehTeste(corpo?.teste) || !respostasValidas(corpo.teste, corpo.respostas)) return Response.json({ erro: "Respostas inválidas" }, { status: 400 });
  const a = await ok(db().from("da_analises").insert({ teste: corpo.teste, respostas: corpo.respostas, email: c.email }).select("id").single());
  await lembrarAnalise(a!.id);
  return Response.json({ destino: `/painel/${a!.id}` });
}
