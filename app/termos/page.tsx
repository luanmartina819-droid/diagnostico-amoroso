import type { Metadata } from "next";
import { Rodape, Topo } from "@/components/Pecas";
import { GARANTIA_DIAS } from "@/lib/config";
export const metadata: Metadata = { title: "Termos de uso" };
export default function Page() {
  return <div className="rel"><Topo /><main className="estreito texto pilha"><h1>Termos de uso</h1>
    {(process.env.RESPONSAVEL_NOME || process.env.CONTATO_EMAIL) && <p>{process.env.RESPONSAVEL_NOME && `Responsável: ${process.env.RESPONSAVEL_NOME}. `}{process.env.CONTATO_EMAIL && `Contato: ${process.env.CONTATO_EMAIL}.`}</p>}
    <h2>O que é o serviço</h2><p>Um questionário que organiza as suas respostas e mostra uma interpretação automática, feita por regras de pontuação. Ele não prova nem garante o que outra pessoa sente e não substitui psicólogo.</p>
    <h2>Quando você tem acesso</h2><p>O sistema abre depois que o pagamento é confirmado. A página de venda explica o que cada plano inclui.</p>
    <h2>Quem pode usar</h2><p>Pessoas com 18 anos ou mais.</p>
    <h2>Respeito</h2><p>O conteúdo não pode ser usado para perseguir, vigiar ou insistir com alguém que pediu distância.</p>
    <h2>Pagamento e reembolso</h2><p>O pagamento é único e processado pela Cakto. Você pode desistir em até {GARANTIA_DIAS} dias após a compra e receber todo o valor de volta. O acesso ao sistema termina com o reembolso.</p>
  </main><Rodape /></div>;
}
