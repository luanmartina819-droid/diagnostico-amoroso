import { db, fecharSessao, ok, sessao } from "@/lib/servidor";

export async function POST() {
  const email = await sessao();
  if (!email) return Response.json({ erro: "Entre de novo" }, { status: 401 });
  await ok(db().from("da_analises").delete().eq("email", email));
  await ok(db().from("da_diario").delete().eq("email", email));
  await ok(db().from("da_links_acesso").delete().eq("email", email));
  await fecharSessao();
  return Response.json({ ok: true });
}
