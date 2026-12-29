import "server-only";
import { redirect } from "next/navigation";
import { cliente } from "./servidor";
import { INICIO, type Teste } from "./testes";

/** Sem pagamento, volta para a página de venda. Com a análise já usada, volta para a central. */
export async function exigirAcesso(teste: Teste) {
  const c = await cliente();
  if (!c) redirect(`${INICIO[teste]}#planos`);
  if (c.livres > 0) return;
  redirect("/painel");
}

export async function exigirPlano(plano?: "premium") {
  const c = await cliente();
  if (!c) redirect("/#planos");
  if (plano && c.plano !== plano) redirect("/painel");
}
