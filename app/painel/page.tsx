import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Conta } from "@/components/Acoes";
import { Central } from "@/components/Central";
import { SairRapido } from "@/components/Dossie";
import { Historico, type ItemHistorico } from "@/components/Historico";
import { Rodape, Topo } from "@/components/Pecas";
import type { Feita } from "@/lib/missoes";
import { analiseDoNavegador, cliente, compraDoNavegador, db, ok, sessao } from "@/lib/servidor";
export const metadata: Metadata = { title: "Seu sistema", robots: { index: false } };

export default async function Page() {
  const c = await cliente();
  if (!c) redirect("/entrar");
  // Sem entrar pelo e-mail, este navegador só vê a análise que ele mesmo fez.
  const logada = !!(await sessao()), daqui = await analiseDoNavegador();
  let q = db().from("da_analises").select("*").eq("email", c.email);
  if (!logada) q = q.eq("id", daqui ?? "00000000-0000-0000-0000-000000000000");
  const itens = (await ok(q.order("criado_em", { ascending: false }).limit(50)) ?? []) as ItemHistorico[];
  const ult = itens.find((i) => i.teste === "relacao") as (ItemHistorico & { missoes: Feita[] }) | undefined;
  const foco = (await compraDoNavegador())?.teste ?? itens[0]?.teste ?? "relacao";
  return <div className="rel"><Topo inicio="/painel"><SairRapido /></Topo><main className="larg quiz pilha g">
    <h1>Por onde você quer começar?</h1>
    <Central plano={c.plano} livres={c.livres} foco={foco} missao={ult && { href: `/painel/${ult.id}#missao`, feitas: ult.missoes.length }} />
    {itens.length > 0 && <section className="pilha" id="mapas"><h2>Suas análises</h2><Historico itens={itens} abrir={(id, x) => <a href={`/painel/${id}`}>{x}</a>} /></section>}
    {!logada && <p className="caixa"><span>Para voltar depois ou usar o diário, abra o link que enviamos para o e-mail da compra.</span></p>}
    <Conta /></main><Rodape /></div>;
}
