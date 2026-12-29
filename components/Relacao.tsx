import type { ReactNode } from "react";
import { GARANTIA_DIAS, PLANOS, type Plano } from "@/lib/config";
import { AVISO_RELACAO, marcasDe, type RelatorioRelacao } from "@/lib/relacao";
import { Cartas } from "./Cartas";
import { BarraFixa, Cadeado, Cena, Lacuna, Raspadinha, Toque, Versoes } from "./Venda";
import { analisar, conversaExemplo, lerConversa } from "@/lib/conversa";
import { Mapa } from "./Mapa";
import { Linhas } from "./RaioX";
import { Barra, Planos, Seta } from "./Pecas";

const EXEMPLO = marcasDe({ carinho: 2, carinho_quando: 1, conversa: 3, conversa_quando: 2, celular: 3, celular_quando: 2, planos: 2, planos_quando: 2, some: 2, some_quando: 2, resposta: 2, resposta_quando: 3 });

const DEMO = analisar(lerConversa(conversaExemplo(Date.UTC(2026, 11, 28))), "Eu", "Ele");
const Preso = () => <p className="tranca"><Cadeado /><i /><i /></p>;
/** Amostras das telas do sistema. O conteúdo é de exemplo. */
const TELAS: { nome: string; texto: string; premium?: boolean; tela: ReactNode }[] = [
  { nome: "O mapa do ponto de virada", texto: "Você descobre em que época as coisas mudaram e o que veio primeiro.", tela: <><Mapa marcas={EXEMPLO} virada={2} /><p className="tit">4 das 6 mudanças começaram na mesma época</p></> },
  { nome: "Três cartas para abrir", texto: "No começo você dá um palpite. No fim, vira a carta e vê se acertou.", tela: <><p className="tit">Abra suas cartas</p><p className="cartinha ab">Seu palpite estava certo?<small>Não foi o que você pensava…</small></p><p className="cartinha">O que veio primeiro?<small>Toque para abrir</small></p><p className="cartinha">Pode ser outra coisa?<small>Toque para abrir</small></p></> },
  { nome: "Quem está tentando?", texto: "Sete missões, uma por dia. Você faz, volta e conta, e o placar mostra o esforço dele.", premium: true, tela: <><div className="missao fechada"><span>Missão 3</span><b>Sua carta de hoje chegou</b><small>Toque para virar</small></div><div className="placar"><p><b>1</b> de 2</p><p>vez em que ele se aproximou</p></div></> },
  { nome: "O decifrador de mensagens", texto: "Toque na frase que ele mandou. Veja três leituras e o que responder.", tela: <><p className="tit">O que ele quis dizer?</p><p className="fala-ele">depois a gente conversa</p><p><b>Pode ser</b></p><Preso /><Preso /><Preso /></> },
  { nome: "Intuição ou medo?", texto: "Oito toques mostram se a sua dúvida se apoia em fato ou em medo.", tela: <><p className="tit">São os dois ao mesmo tempo</p><div className="linha"><b>Fato</b><span>6 de 8</span><Barra v={6} max={8} /></div><div className="linha"><b>Medo</b><span>5 de 8</span><Barra v={5} max={8} /></div><p className="tit" style={{ marginTop: 14 }}>O que fazer agora</p><Preso /></> },
  { nome: "Duas versões", texto: "Coloque lado a lado o que ele contou em dias diferentes. O sistema marca o que não bate.", premium: true, tela: <><p className="tit">2 de 3 pontos não batem</p><div className="par difere"><p><b>Onde</b><em>Não bate</em></p><p>no trabalho</p><p>na casa do irmão</p></div><div className="par difere"><p><b>Voltou</b><em>Não bate</em></p><p>22h</p><p>quase meia-noite</p></div></> },
  { nome: "Antes de mandar", texto: "Cole a mensagem que você quer enviar e veja como ela vai soar para ele.", premium: true, tela: <><p className="fala-eu">Você nunca me responde! Quem é ela??</p><p className="selo ajuste">Quase. Ajuste antes</p><p className="caixa">“Nunca” faz ele discutir a palavra.</p><p className="caixa">Já vem com a acusação pronta.</p></> },
  { nome: "O simulador de conversa", texto: "Treine com alguém que foge, se irrita ou nega, antes da conversa de verdade.", premium: true, tela: <div className="conversa"><p className="fala-ele">Ih, lá vem. Agora não.</p><p className="fala-eu">Tudo bem. Quando acabar, quero 20 minutos com você.</p><p className="retorno abriu"><b>A conversa abriu.</b> Você respeitou o momento e marcou a hora.</p><p className="fala-ele">Tá. O que foi?</p></div> },
  { nome: "O diário de 10 segundos", texto: "Um toque por dia mostra se vocês estão melhorando ou se afastando.", premium: true, tela: <><p className="tit">Últimos 14 dias</p><div className="colunas" style={{ height: 170 }}>{[50, 25, 50, 25, 25, 50, 75, 50, 75, 100].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div><p>Os últimos dias foram melhores que os anteriores.</p></> },
  { nome: "O relatório para guardar", texto: "Seu mapa e as explicações em PDF. No Premium, vem também o roteiro de conversa e o seu dossiê.", tela: <div className="folha"><p className="tit">4 das 6 mudanças começaram na mesma época</p><b>De 3 a 6 meses atrás</b><p>O carinho diminuiu.</p><b>De 1 a 3 meses atrás</b><p>Vocês conversam menos. Os planos sumiram.</p><b>O que isso quer dizer</b><p>Costuma existir um acontecimento em comum.</p></div> },
];

const CENAS = [["online", "Ele disse que ia dormir", "Ele dá boa noite às 23:08 e aparece online às 01:12"], ["digita", "A pergunta que você apaga", "Ela digita três perguntas, apaga todas e manda só boa noite"], ["versoes", "A história que mudou", "Na segunda ele conta uma versão e na quinta conta outra"]];
/** O que a cliente leva, em uma linha cada. */
const ENTREGAS: [string, string, boolean][] = [
  ["Raio-X da conversa", "o mês em que o WhatsApp de vocês mudou", true], ["Mapa do ponto de virada", "a época em que tudo começou a mudar", false], ["3 cartas para abrir", "o que veio primeiro e se você acertou", false],
  ["Relatório em PDF", "para guardar e reler com calma", false], ["10 mensagens decifradas", "três leituras e uma resposta para cada", false],
  ["Teste Intuição ou medo?", "quanto da dúvida é fato", false], ["Comparador de versões", "marca o que não bate na história dele", true],
  ["Conferência de mensagem", "como o textão vai soar antes de mandar", true], ["9 momentos de treino", "ele foge, se irrita ou nega, e você responde", true],
  ["Roteiro da conversa", "feito com as suas respostas", true], ["7 missões: quem está tentando?", "uma por dia, com o placar do esforço dele", true],
  ["Diário e dossiê", "o que você sabe, percebe e falta esclarecer", true], ["Mapas ilimitados", "refaça e compare com o anterior", true],
];
const DOIS = "No Básico e no Premium", SO = "No Premium";
/** Situação, ferramenta, como usar e em qual plano vem. */
const CASOS: [string, string, string[], string][] = [
  ["Ele mudou e eu não sei quando começou", "Ponto de virada", ["Dê um palpite sobre o que mudou primeiro.", "Passe por 16 cenas e marque o que é novo.", "Veja no mapa quais mudanças começaram juntas."], DOIS],
  ["Quero saber se ele também está tentando", "Quem está tentando?", ["Vire a carta do dia depois do seu mapa.", "Faça a missão na vida real.", "Volte, conte o que aconteceu e veja o placar."], "A primeira no Básico, as 7 no Premium"],
  ["Acho que a nossa conversa esfriou", "Raio-X da conversa", ["Exporte a conversa do WhatsApp, sem mídia.", "Escolha o arquivo no sistema.", "Veja o mês em que mudou, com antes e depois."], SO],
  ["Não sei se é coisa da minha cabeça", "Intuição ou medo?", ["Pense na dúvida que não sai da sua cabeça.", "Responda oito frases com um toque.", "Veja quanto é fato, quanto é medo e o que fazer."], DOIS],
  ["Ele mandou uma mensagem estranha", "Decifrar mensagem", ["Toque na frase mais parecida com a dele.", "Abra as três leituras, uma por vez.", "Use a resposta sugerida, do seu jeito."], DOIS],
  ["Ele contou a história de dois jeitos", "Duas versões", ["Anote o que ele disse na primeira vez.", "Anote o que ele disse depois.", "Veja o que não bate e como perguntar sem acusar."], SO],
  ["Estou com raiva e quero mandar textão", "Antes de mandar", ["Cole a mensagem antes de enviar para ele.", "Veja o que vai virar briga.", "Reescreva com um fato, um sentimento e um pedido."], SO],
  ["Preciso conversar, mas ele sempre foge", "Simulador de conversa", ["Escolha como ele costuma reagir.", "Treine três momentos da conversa.", "Leve o roteiro feito com as suas respostas."], SO],
  ["Tem dia bom e dia ruim, e eu fico perdida", "Diário", ["Marque como foi o dia em dez segundos.", "Anote um fato, se quiser.", "Veja a tendência dos últimos 14 dias."], SO],
];

export function InicioRelacao({ foto, titulo, texto, comprar }: { foto: string; titulo: string; texto: string; comprar: (p: Plano, conteudo: ReactNode, classe: string) => ReactNode }) {
  // Todo botão da página vai direto para o pagamento.
  const cta = comprar("premium", <><span>Descobrir agora<small>R$ {PLANOS.premium.preco}, pagamento único</small></span><Seta /></>, "cta pulsa");
  const faq = [
    ["Isso descobre se ele está me traindo?", "Não, e nenhum sistema consegue. O mapa mostra quando as coisas mudaram, o que mais pode explicar cada uma e o que perguntar para ele."],
    ["Quando eu recebo o acesso?", "Assim que o pagamento é confirmado. O sistema abre na mesma página e o link também chega no seu e-mail."],
    ["Ele vai ficar sabendo?", "O sistema não entra em contato com ele nem pede o nome dele. O recibo e o link chegam no seu e-mail e a cobrança aparece no seu extrato. Se ele tem acesso ao seu celular ou às suas contas, leve isso em conta."],
    ["Vocês leem a minha conversa do WhatsApp?", "Não. O Raio-X lê o arquivo na tela do seu aparelho. Ele não é enviado para nós nem fica salvo."],
    ["E se eu não gostar?", `Você tem ${GARANTIA_DIAS} dias para pedir o dinheiro de volta.`],
  ];
  return <main>
    <div className="cena-abre" aria-hidden="true"><p>Ele disse que ia dormir.</p><b>Online às 01:12</b></div>
    <section className="capa"><img className="foto" src={foto} width={1040} height={1120} alt="Mulher preocupada olhando para o celular" fetchPriority="high" />
      <div className="avisos" aria-hidden="true"><span>Online às 01:12</span><span>Mensagem apagada</span><span>Quem é essa?</span></div>
      <div className="capa-texto pilha larg"><h1>{titulo}</h1><p className="lide">{texto}</p><Lacuna />{cta}<p className="mini garante">Abre na hora. {GARANTIA_DIAS} dias de garantia. {comprar("basico", `Ou só o Básico, R$ ${PLANOS.basico.preco}`, "")}</p></div></section>
    <section className="faixa noite"><div className="estreito pilha g"><h2>Tem uma pergunta aqui embaixo</h2><Raspadinha acao={comprar("premium", `Ver a ordem, R$ ${PLANOS.premium.preco}`, "bt forte")} /></div></section>
    <section className="faixa clara"><div className="larg dupla"><div className="pilha g"><h2>O WhatsApp de vocês sabe o mês em que mudou</h2><p className="lide">Suba a conversa e o Raio-X mede tudo: quem puxa assunto, quanto ele demora, o tamanho das respostas e o carinho.</p>
      <p><b>A conversa não sai do seu celular.</b> Ela é lida na sua tela, e ninguém recebe.</p><div>{comprar("premium", `Fazer meu raio-x, R$ ${PLANOS.premium.preco}`, "bt escuro")}</div></div>
      <figure className="prova"><p className="tit">{DEMO.titulo}</p><Linhas meses={DEMO.meses} medida="resposta" virada={DEMO.virada} /><figcaption className="mini">Tempo de resposta. Conversa inventada, como exemplo.</figcaption></figure></div></section>
    <section className="faixa pilha g"><div className="larg"><h2>Qual dessas noites já foi a sua?</h2></div>
      <div className="telas cenas" tabIndex={0} role="region" aria-label="Cenas em vídeo">{CENAS.map(([n, t, d]) => <article key={n}><Cena nome={n} descricao={d} /><h3>{t}</h3></article>)}</div></section>
    <section className="faixa noite"><div className="estreito pilha g"><h2>Tem coisa que não bate</h2><Versoes acao={comprar("premium", `Quero descobrir, R$ ${PLANOS.premium.preco}`, "bt forte")} /></div></section>
    <section className="faixa clara"><div className="larg pilha g"><h2>Qual dessas você já recebeu?</h2><Toque acao={comprar("premium", `Destrancar por R$ ${PLANOS.premium.preco}`, "bt")} /></div></section>
    <section className="faixa pilha g"><div className="larg pilha"><h2>Um sistema com 10 ferramentas</h2><p className="lide">Todas trabalham com o que você viveu. Abrem na hora em que o pagamento é confirmado.</p></div>
      <div className="telas" tabIndex={0} role="region" aria-label="Telas do sistema">{TELAS.map((t) => <article key={t.nome}><div className="fone" aria-hidden="true">{t.tela}</div><div><h3>{t.nome}</h3><p>{t.texto}</p><span className="so">{t.premium ? "No Premium" : "No Básico e no Premium"}</span></div></article>)}</div>
      <p className="larg mini">Telas com conteúdo de exemplo.</p></section>
    <section className="faixa noite"><div className="estreito pilha g"><div className="pilha"><h2>O que está acontecendo com você?</h2><p>Toque na sua situação e veja qual ferramenta usar.</p></div>
      <div className="casos">{CASOS.map(([caso, nome, passos, onde]) => <details key={caso} name="caso"><summary>{caso}</summary><div className="pilha"><h3>{nome}</h3><ol>{passos.map((p) => <li key={p}>{p}</li>)}</ol><span className="so">{onde}</span></div></details>)}</div></div></section>
    <section className="faixa clara"><div className="larg dupla"><div className="pilha g"><h2>O mais importante não é o que mudou. É quando.</h2>
      <ol className="passos um"><li><h3>Dê seu palpite</h3><p>O que você acha que mudou primeiro?</p></li>
        <li><h3>Passe por 16 cenas</h3><p>Uma mensagem seca, um horário estranho, um plano desmarcado. Diga o que é novo.</p></li>
        <li><h3>Veja o ponto de virada</h3><p>E saia com a pergunta certa para fazer a ele.</p></li></ol></div><Cena nome="virada" descricao="O mapa se montando: seis mudanças entram no tempo e quatro começam na mesma época" /></div></section>
    <section className="faixa"><div className="larg pilha g"><div className="pilha"><h2>O que chega para você</h2><p className="lide">Tudo abre no celular, sem instalar nada.</p></div>
      <div className="kit" aria-hidden="true"><div className="folha k1"><p className="tit">Seu relatório</p><b>O que veio primeiro</b><i /><i /><b>O que mudou junto</b><i /><i /><i /></div><div className="folha k2"><p className="tit">Roteiro da conversa</p><b>Abra assim</b><i /><i /><b>Pergunte isto</b><i /><i /></div>
        <div className="fone k3"><Mapa marcas={EXEMPLO} virada={2} /><p className="tit">4 das 6 mudanças começaram na mesma época</p></div><p className="cartinha k4">Seu palpite estava certo?</p><p className="cartinha ab k5">O que veio primeiro?</p></div>
      <ul className="entregas">{ENTREGAS.map(([t, d, pr]) => <li key={t}><b>{t}</b><span>{d}</span>{pr && <em>Premium</em>}</li>)}</ul>
      <div>{cta}</div></div></section>
    <section className="faixa" id="planos"><div className="estreito pilha"><h2>Descubra ainda hoje</h2>
      <Planos botao={(p, t) => comprar(p, t, "bt")} basico={["Ponto de virada, com mapa e três cartas", "Intuição ou medo?", "O que mais pode explicar cada mudança", "Decifrador de mensagens", "A primeira missão de “Quem está tentando?”", "Relatório em PDF"]}
        premium={["Raio-X da conversa do WhatsApp", "Duas versões", "Antes de mandar", "Simulador de conversa", "Diário de 10 segundos", "Roteiro de conversa feito com as suas respostas", "Dossiê para separar fato de sensação", "As 7 missões e o placar do esforço dele", "Mapas ilimitados, com histórico"]} />
      <p className="caixa"><span>Você tem medo da reação dele? Não precisa comprar nada. <a href="/ajuda">Veja como pedir ajuda</a> ou ligue 180, grátis, 24 horas.</span></p></div></section>
    <section className="faixa fim"><div className="estreito pilha"><h2>Dúvidas comuns</h2><div>{faq.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>{cta}</div></section>
    <BarraFixa acao={comprar("premium", "Descobrir agora", "bt")} />
  </main>;
}

export function CompletoDaRelacao({ r, acoes, missao, dossie }: { r: RelatorioRelacao; acoes: ReactNode; missao: ReactNode; dossie: ReactNode }) {
  return <main className="pilha g rev" style={{ paddingBottom: 56 }}>
    <section className="revela"><div className="estreito pilha">{r.marcas.length > 0 && <Mapa marcas={r.marcas} virada={r.virada} />}
      <div className="pilha surge" style={{ animationDelay: `${0.25 * r.marcas.length + 0.6}s` }}><h1>{r.titulo}</h1><p className="lide">{r.frase}</p><div className="acoes">{acoes}</div></div></div></section>
    <div className="estreito pilha g">
      {r.primeiro && r.palpite && <Cartas cartas={[
        { frente: "Seu palpite estava certo?", verso: r.palpite }, { frente: "O que veio primeiro?", verso: r.primeiro },
        r.conversa ? { frente: "O que perguntar a ele?", verso: `“${r.conversa.perguntas[0]}”` } : { frente: "Pode ser outra coisa?", verso: r.mudou[0].outra }]} />}
      {missao}
      {r.resumo.length > 0 && <section className="pilha"><h2>O que isso quer dizer</h2>{r.resumo.map((t) => <p key={t}>{t}</p>)}</section>}
      {r.mudou.length > 0 && <section><h2 style={{ marginBottom: 14 }}>Na ordem em que apareceu</h2>
        <ol className="dias ordem">{r.mudou.map((m, i) => <li key={m.nome}><b>{i + 1}</b><div><h3>{m.nome}</h3><p className="quando">{m.quando}</p><p>{m.texto}</p><p className="suave">Outra explicação: {m.outra}</p></div></li>)}</ol></section>}
      {r.jeito.length > 0 && <section className="pilha"><h2>O que sempre foi assim</h2><p>Não é sinal de mudança. Se incomoda, também merece conversa.</p><ul>{r.jeito.map((j) => <li key={j}>{j}</li>)}</ul></section>}
      <section className="pilha"><h2>Mudança por área</h2>{r.areas.map((a) => <div className="linha" key={a.nome}><b>{a.nome}</b><span>{a.pontos} de {a.max}</span><Barra v={a.pontos} max={a.max} /></div>)}
        {r.bem.length > 0 && <p>Sem mudança: {r.bem.join(", ").toLowerCase()}.</p>}</section>
      {r.conversa && <section className="pilha"><h2>Roteiro da conversa</h2><h3>Perguntas para o seu caso</h3>{r.conversa.perguntas.map((p) => <p className="caixa" key={p}>{p}</p>)}
        <ol className="dias ordem">{r.conversa.passos.map((p, i) => <li key={p.nome}><b>{i + 1}</b><div><h3>{p.nome}</h3><p className="suave">{p.texto}</p></div></li>)}</ol></section>}
      {dossie}
      <p className="mini">{AVISO_RELACAO} Se em algum momento você sentir medo dele, ligue 180. É grátis e funciona 24 horas.</p>
    </div>
  </main>;
}
