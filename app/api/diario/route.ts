import { entradaValida, hoje } from "@/lib/ferramentas";
import { acessoDe, db, ok, sessao } from "@/lib/servidor";

export async function POST(req: Request) {
  const e = entradaValida(await req.json().catch(() => null));
  if (!e) return Response.json({ erro: "Entrada inválida" }, { status: 400 });
  const email = await sessao(); // o diário é pessoal: exige entrada pelo e-mail
  if (!email || (await acessoDe(email)).plano !== "premium") return Response.json({ erro: "Sem acesso" }, { status: 403 });
  await ok(db().from("da_diario").upsert({ email, dia: hoje(), ...e }, { onConflict: "email,dia" }));
  return Response.json({ ok: true });
}
