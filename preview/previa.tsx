// Prévia clicável: usa as mesmas telas do site, com pagamento simulado e sem servidor.
import { useState, type MouseEvent, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Central } from "../components/Central";
import { Dossie, SairRapido } from "../components/Dossie";
import { Decifrar, Diario, Ensaio } from "../components/Ferramentas";
import { DuasVersoes, Intuicao, Mandar } from "../components/Ferramentas2";
import { Missoes } from "../components/Missoes";
import { RaioX } from "../components/RaioX";
import { Historico, type ItemHistorico } from "../components/Historico";
import { Inicio } from "../components/Inicio";
import { Rodape, Seta, Topo } from "../components/Pecas";
import { Quiz } from "../components/Quiz";
import { Experiencia } from "../components/Experiencia";
import { CompletoDaRelacao, InicioRelacao } from "../components/Relacao";
import { Seguranca } from "../components/Seguranca";
import { ResultadoCompleto } from "../components/Resultado";
import { VIDEOS } from "../components/Venda";
import { PLANOS, type Plano } from "../lib/config";
import { relatorio } from "../lib/motor";
import type { Respostas } from "../lib/quiz";
import { GANCHOS, relatorioRelacao, type Nota } from "../lib/relacao";
import { hoje } from "../lib/ferramentas";
import { missoes, type Feita } from "../lib/missoes";
import type { Teste } from "../lib/testes";
declare const VIDEOS_PREVIA: Record<string, string>, FOTO_EX: string, FOTO_RELACAO: string;

type Tela = "inicio" | "quiz" | "pagar" | "completo" | "central" | "decifrar" | "ensaio" | "diario" | "raio-x" | "intuicao" | "versoes" | "mandar" | "ajuda" | "aviso";
const data = (d: number) => new Date(Date.now() - d * 864e5).toISOString();
const EXEMPLOS: ItemHistorico[] = [
  { id: "ex-r", teste: "relacao", criado_em: data(32), respostas: { reacao: 1, fase: 3, palpite: 2, conversa: 3, conversa_quando: 2, resposta: 2, resposta_quando: 2, assunto: 0, recado: 0, historias: 0, combinado: 0, irrita: 1, esquece: 0, celular: 3, celular_quando: 3, some: 2, some_quando: 2, novidades: 0, dinheiro: 0, carinho: 2, carinho_quando: 1, sozinho: 0, planos: 1, repara: 2, repara_quando: 2 } },
  { id: "ex-e", teste: "ex", criado_em: data(40), respostas: { tempo: 1, quem: 0, distancia: 0, alguem: 2, inicia: 1, demora: 2, respostas: 2, pergunta: 1, stories: 2, curte: 1, fotos: 2, lembra: 1, amigos: 0, ciume: 0, encontro: 0 } },
];
const DIAS = [0, 1, 0, 1, 1, 2, 1, 2].map((nota, i) => ({ dia: new Date(Date.now() - (8 - i) * 864e5).toISOString().slice(0, 10), nota, fato: i === 7 ? "Ele me chamou para dar uma volta" : i === 2 ? "Jantou vendo o celular" : "" }));

function App() {
  const [teste, setTeste] = useState<Teste>("relacao");
  const [g, setG] = useState(0);
  const [tela, setTela] = useState<Tela>("inicio");
  const [itens, setItens] = useState(EXEMPLOS);
  const [atual, setAtual] = useState(EXEMPLOS[0]);
  const [plano, setPlano] = useState<Plano>("premium");
  const [notas, setNotas] = useState<Record<string, Nota[]>>({ "ex-r": [{ tipo: "sei", texto: "Na terça ele chegou às 23h e não avisou" }, { tipo: "percebo", texto: "Ele parece distante no jantar" }, { tipo: "esclarecer", texto: "Por que o horário do trabalho mudou?" }] });
  const [feitas, setFeitas] = useState<Record<string, Feita[]>>({});
  const [aviso, setAviso] = useState("");
  const rel = teste === "relacao";
  const ir = (t: Tela) => { setTela(t); scrollTo(0, 0); };
  const avisar = (t: string) => { setAviso(t); ir("aviso"); };
  const links = (e: MouseEvent) => {
    const el = e.target as Element;
    if (el.closest(".sair")) { e.stopPropagation(); return avisar("No site publicado, este botão troca a página pelo Google na hora."); }
    const h = el.closest("a")?.getAttribute("href");
    if (!h || h.startsWith("tel:")) return;
    e.preventDefault();
    if (h === "#planos") document.getElementById("planos")?.scrollIntoView(); else if (h === "/ajuda") ir("ajuda"); else if (h === "/" || h === "/ex") ir("inicio"); else if (h === "/quiz" || h === "/relacao/teste") { setTeste(h === "/quiz" ? "ex" : "relacao"); ir("quiz"); } else if (h === "/entrar" || h === "/painel") ir("central"); else if (h === "#mapas") document.getElementById("mapas")?.scrollIntoView(); else if (h.startsWith("/painel/")) ir(h.slice(8) as Tela);
    else avisar("Termos e Privacidade já estão prontos no projeto. Só falta preencher seu nome e contato.");
  };
  const fim = async (respostas: Respostas) => { const n = { id: String(Date.now()), teste, criado_em: new Date().toISOString(), respostas }; setAtual(n); setItens((x) => [n, ...x]); ir("completo"); };
  const abrir = (id: string) => { const i = itens.find((x) => x.id === id)!; setTeste(i.teste); setAtual(i); ir("completo"); };
  const comprar = (p: Plano, t: ReactNode, classe = "bt") => <button className={classe || "linque"} onClick={() => { setPlano(p); ir("pagar"); }}>{t}</button>;
  const pdf = <button className="bt" onClick={() => avisar("O PDF é gerado no site publicado. Na conversa vai um exemplo pronto para você abrir.")}>Baixar PDF</button>;
  const cta = <a className="cta" href="#planos"><span>Liberar minha análise</span><Seta /></a>;

  return <div className={rel || ["central", "decifrar", "ensaio", "diario", "raio-x", "intuicao", "versoes", "mandar"].includes(tela) ? "rel" : ""} onClickCapture={links}>
    <div style={{ background: "#fff", color: "#111", padding: "10px 20px", fontSize: 14, display: "flex", flexWrap: "wrap", gap: "8px 14px", alignItems: "center", justifyContent: "center" }}>
      <b>Prévia, pagamento simulado</b>
      <label style={{ fontWeight: 500 }}>Página: <select value={rel ? String(g) : "ex"} style={{ font: "16px sans-serif", minHeight: 40, maxWidth: 260, color: "#111", background: "#fff", border: "1px solid #777", borderRadius: 8 }}
        onChange={(e) => { const v = e.target.value; setTeste(v === "ex" ? "ex" : "relacao"); if (v !== "ex") setG(Number(v)); ir("inicio"); }}>
        {GANCHOS.map((x, i) => <option key={x.slug} value={i}>{i + 1}. {x.titulo}</option>)}<option value="ex">Teste da ex</option></select></label>
    </div>
    <Topo>{rel ? <SairRapido /> : tela === "completo" ? <a href="/painel">Central</a> : <a href="/entrar">Já comprei</a>}</Topo>
    {tela === "inicio" && (rel ? <InicioRelacao key={g} foto={FOTO_RELACAO} titulo={GANCHOS[g].titulo} texto={GANCHOS[g].texto} comprar={comprar} /> : <Inicio foto={FOTO_EX} cta={cta} botao={comprar} />)}
    {tela === "quiz" && (rel ? <Experiencia enviar={fim} /> : <Quiz enviar={fim} />)}
    {tela === "ajuda" && <main className="estreito quiz"><Seguranca /></main>}
    {tela === "pagar" && <main className="estreito quiz pilha"><h1>Aqui abre o checkout da Cakto</h1><p>Plano {PLANOS[plano].nome}, R$ {PLANOS[plano].preco}. No site publicado, o sistema abre sozinho quando a Cakto confirma o pagamento.</p>
      <button className="cta" onClick={() => ir("central")}><span>Simular pagamento aprovado</span><Seta /></button><div><button className="bt liso" onClick={() => ir("inicio")}>Voltar</button></div></main>}
    {tela === "completo" && (rel ? <CompletoDaRelacao r={relatorioRelacao(atual.respostas, plano)} acoes={<>{pdf}<a className="bt" href="/painel">Voltar à central</a></>} missao={<Missoes key={`${atual.id}${plano}`} semEspera lista={missoes(atual.respostas)} inicial={feitas[atual.id] ?? []} plano={plano} hoje={hoje()} subir={comprar("premium", "Liberar o Premium")} salvar={async (r) => setFeitas((x) => ({ ...x, [atual.id]: [...(x[atual.id] ?? []), { r, dia: hoje() }] }))} />} dossie={plano === "premium" && <Dossie key={atual.id} inicial={notas[atual.id] ?? []} salvar={async (n) => setNotas((x) => ({ ...x, [atual.id]: n }))} />} />
      : <ResultadoCompleto r={relatorio(atual.respostas, plano)} acoes={pdf} />)}
    {tela === "central" && <main className="larg quiz pilha g"><h1>Por onde você quer começar?</h1><Central plano={plano} livres={1} foco={teste} />
      <section className="pilha" id="mapas"><h2>Suas análises</h2><p className="mini">As duas mais antigas são exemplos.</p><Historico itens={itens} abrir={(id, c) => <button onClick={() => abrir(id)}>{c}</button>} /></section></main>}
    {tela === "decifrar" && <Decifrar />}{tela === "ensaio" && <Ensaio />}{tela === "raio-x" && <RaioX />}{tela === "intuicao" && <Intuicao />}{tela === "versoes" && <DuasVersoes />}{tela === "mandar" && <Mandar />}
    {tela === "diario" && <><p className="estreito mini">Dias de exemplo já preenchidos.</p><Diario inicial={DIAS} salvar={async () => {}} /></>}
    {tela === "aviso" && <main className="estreito quiz pilha"><h2>{aviso}</h2><div><a className="bt" href="/">Voltar ao início</a></div></main>}
    <Rodape />
  </div>;
}
Object.assign(VIDEOS, VIDEOS_PREVIA);
createRoot(document.getElementById("app")!).render(<App />);
