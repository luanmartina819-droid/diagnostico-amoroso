import { redirect } from "next/navigation";
import { abrirSessao, usarLink } from "@/lib/servidor";

export async function POST(req: Request) {
  const email = await usarLink(String((await req.formData()).get("t") ?? ""));
  if (!email) redirect("/entrar?expirou=1");
  await abrirSessao(email);
  redirect("/painel");
}
