import type { ReactNode } from "react";
import { Planos } from "./Pecas";
import { GARANTIA_DIAS, type Plano } from "@/lib/config";

const FAQ = [
  ["Quando eu recebo o acesso?", "Assim que o pagamento é confirmado. O sistema abre na mesma página e o link também chega no e-mail da compra."],
  ["O teste garante que ela sente saudade?", "Não, e desconfie de quem garante. Ele organiza os sinais que você contou e mostra o que costuma indicar interesse e o que pode ser só educação."],
  ["Ela vai saber que eu fiz?", "Não. O teste não entra em contato com ela nem pede o nome dela."],
  ["E se ela me bloqueou?", "A análise não vai sugerir que você procure ela. Nesse caso, o plano Premium é focado em seguir em frente, sem mensagens prontas."],
  ["E se eu não gostar?", `Você tem ${GARANTIA_DIAS} dias para pedir o dinheiro de volta.`],
];

export function Inicio({ cta, foto, botao }: { cta: ReactNode; foto: string; botao: (p: Plano, rotulo: string) => ReactNode }) {
  return <main>
    <section className="heroi">
      <img className="foto" src={foto} width={632} height={1040} alt="Homem preocupado olhando para o celular" fetchPriority="high" />
      <div className="fala pilha larg">
        <h1>Sua ex ainda sente <span className="rosa">saudade?</span></h1>
        <p>Responda 15 perguntas e veja o que os sinais dela indicam, sem adivinhação.</p>
        {cta}
        <p className="mini">Acesso liberado na hora em que o pagamento é confirmado.</p>
      </div>
    </section>
    <section className="faixa roxa"><div className="larg pilha g">
      <h2>Um sinal sozinho não diz nada</h2>
      <ol className="passos">
        <li><h3>Você responde</h3><p className="suave">Perguntas sobre as mensagens, as redes sociais e o jeito dela com você.</p></li>
        <li><h3>O sistema cruza tudo</h3><p className="suave">Cada resposta vale pontos. Quem terminou e há quanto tempo também muda a leitura.</p></li>
        <li><h3>Você entende e decide</h3><p className="suave">O resultado separa interesse de educação e ajuda você a escolher entre conversar ou seguir em frente.</p></li>
      </ol>
    </div></section>
    <section className="faixa" id="planos"><div className="estreito pilha"><h2>Escolha seu acesso</h2>
      <Planos botao={botao} basico={["Análise completa das 15 respostas", "O que é sinal e o que pode ser educação", "Relatório em PDF"]} premium={["Plano de 7 dias", "4 mensagens prontas, quando faz sentido procurar ela", "Novas análises, com histórico para comparar"]} />
    </div></section>
    <section className="faixa roxa"><div className="estreito pilha">
      <h2>Dúvidas comuns</h2>
      <div>{FAQ.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>
      {cta}
    </div></section>
  </main>;
}
