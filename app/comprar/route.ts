import { randomUUID } from "node:crypto";
import { guardarCompra } from "@/lib/servidor";
import { ehTeste } from "@/lib/testes";

// Cria um código para este navegador e segue para o checkout da Cakto.
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams, teste = q.get("teste");
  const checkout = process.env[q.get("plano") === "basico" ? "CAKTO_CHECKOUT_BASICO" : "CAKTO_CHECKOUT_PREMIUM"];
  if (!checkout) return new Response(null, { status: 303, headers: { Location: "/em-breve", "Cache-Control": "no-store" } });
  const codigo = randomUUID();
  await guardarCompra(codigo, ehTeste(teste) ? teste : "relacao");
  const u = new URL(checkout);
  u.searchParams.set("callback", codigo);
  return new Response(null, { status: 303, headers: { Location: u.href, "Cache-Control": "no-store" } });
}
