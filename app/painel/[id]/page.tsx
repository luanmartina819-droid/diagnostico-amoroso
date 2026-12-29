import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Rodape, Topo } from "@/components/Pecas";
import { DossieConectado, SairRapido } from "@/components/Dossie";
import { CompletoDaRelacao } from "@/components/Relacao";
import { ResultadoCompleto } from "@/components/Resultado";
import { relatorio } from "@/lib/motor";
import { relatorioRelacao } from "@/lib/relacao";
import { abrirAnalise } from "@/lib/servidor";
export const metadata: Metadata = { title: "Análise completa", robots: { index: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await abrirAnalise(id);
  if (!a) redirect("/entrar");
  const pdf = <a className="bt" href={`/api/pdf/${id}`}>Baixar PDF</a>;
  if (a.analise.teste === "relacao") return <div className="rel"><Topo inicio="/"><SairRapido /></Topo>
    <CompletoDaRelacao r={relatorioRelacao(a.analise.respostas, a.plano)} acoes={<>{pdf}<a className="bt" href="/painel">Voltar à central</a></>} dossie={a.plano === "premium" && <DossieConectado id={id} inicial={a.analise.anotacoes} />} /><Rodape /></div>;
  return <><Topo><a href="/painel">Central</a></Topo>
    <ResultadoCompleto r={relatorio(a.analise.respostas, a.plano)} acoes={pdf} /><Rodape /></>;
}
