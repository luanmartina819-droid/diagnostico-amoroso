"use client";
import { useMemo, useRef, useState } from "react";
import { ErroConversa, NOMES_MEDIDA, analisar, conversaExemplo, lerConversa, mostra, nomeMes, participantes, textoDoArquivo, type Fato, type Medida, type Mes, type Msg, type RaioX as Resultado } from "@/lib/conversa";

const curto = (k: string) => nomeMes(k).slice(0, 3);
/** Linhas dos dois, mês a mês. A faixa marca o mês da virada. */
export function Linhas({ meses, medida, virada }: { meses: Mes[]; medida: Medida; virada: string | null }) {
  const W = 340, H = 210, e = 8, d = 46, t = 20, b = 30, n = meses.length, X = (i: number) => e + (n === 1 ? 0.5 : i / (n - 1)) * (W - e - d);
  const max = Math.max(1, ...meses.flatMap((m) => [m.ele[medida] ?? 0, m.ela[medida] ?? 0])), Y = (v: number) => t + (1 - v / max) * (H - t - b);
  const pts = (q: "ele" | "ela") => meses.flatMap((m, i) => (m[q][medida] === null ? [] : [{ x: X(i), y: Y(m[q][medida]!) }]));
  const el = pts("ele"), la = pts("ela"), vi = virada ? meses.findIndex((m) => m.chave === virada) : -1;
  let ye = el.at(-1)?.y ?? 0, ya = la.at(-1)?.y ?? 0;
  if (Math.abs(ye - ya) < 17) { const m = (ye + ya) / 2, s = ye < ya ? -1 : 1; ye = m + s * 8.5; ya = m - s * 8.5; }
  const passo = Math.ceil(n / 6), resumo = (q: "ele" | "ela") => { const l = meses.filter((m) => m[q][medida] !== null); return l.length ? `de ${mostra(medida, l[0][q][medida]!)} para ${mostra(medida, l.at(-1)![q][medida]!)}` : "sem dados"; };
  return <svg className="linhas" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${NOMES_MEDIDA[medida]} por mês. Ele, ${resumo("ele")}. Você, ${resumo("ela")}.`}>
    {vi >= 0 && <rect x={X(vi) - 11} y={t - 6} width="22" height={H - t - b + 12} rx="8" className="virada" />}
    <path d={`M${e} ${H - b}H${W - d}`} className="eixo" /><text x={e} y={12}>{mostra(medida, max)}</text>
    {meses.map((m, i) => (i % passo === 0 || i === vi) && !(vi >= 0 && i !== vi && Math.abs(i - vi) * ((W - e - d) / Math.max(1, n - 1)) < 28) && <text key={m.chave} x={X(i)} y={H - 10} textAnchor={i ? "middle" : "start"} className={i === vi ? "forte" : ""}>{curto(m.chave)}</text>)}
    <polyline key={`a${medida}`} points={la.map((p) => `${p.x},${p.y}`).join(" ")} className="ela" pathLength={1} /><polyline key={`e${medida}`} points={el.map((p) => `${p.x},${p.y}`).join(" ")} className="ele" pathLength={1} />
    {el.length > 0 && <text x={W - d + 7} y={ye + 4} className="rele">Ele</text>}{la.length > 0 && <text x={W - d + 7} y={ya + 4} className="rela">Você</text>}
  </svg>;
}

const Tabela = ({ l }: { l: Fato[] }) => <ul className="fatos">{l.map((f) => <li key={f.medida}><b>{f.nome}</b><span>{f.antes}</span><i aria-label="passou para">→</i><strong className={f.pior ? "pior" : ""}>{f.depois}</strong></li>)}</ul>;

export function RaioX() {
  const [msgs, setMsgs] = useState<Msg[] | null>(null), [nomes, setNomes] = useState<[string, string] | null>(null), [r, setR] = useState<Resultado | null>(null);
  const [erro, setErro] = useState(""), [lendo, setLendo] = useState(false), [medida, setMedida] = useState<Medida>("resposta"), [exemplo, setExemplo] = useState(false);
  const arq = useRef<HTMLInputElement>(null);
  const zerar = () => { setMsgs(null); setNomes(null); setR(null); setErro(""); setExemplo(false); if (arq.current) arq.current.value = ""; scrollTo(0, 0); };
  function mostrar(m: Msg[], ela: string, ele: string) { const x = analisar(m, ela, ele); setMedida(x.dele.some((f) => f.medida === "resposta") ? "resposta" : x.dele[0]?.medida ?? "resposta"); setR(x); scrollTo(0, 0); }
  async function abrir(f: File | undefined) {
    if (!f) return;
    setErro(""); setLendo(true);
    try { await new Promise((k) => setTimeout(k, 60)); const m = lerConversa(await textoDoArquivo(f)); setNomes(participantes(m)); setMsgs(m); scrollTo(0, 0); }
    catch (e) { setErro(e instanceof ErroConversa ? e.message : "Não consegui abrir este arquivo. Exporte a conversa de novo, sem mídia."); if (arq.current) arq.current.value = ""; }
    setLendo(false);
  }
  const ver = () => { const m = lerConversa(conversaExemplo()); setExemplo(true); mostrar(m, "Eu", "Ele"); };
  const abas = useMemo(() => (r ? (Object.keys(NOMES_MEDIDA) as Medida[]).filter((k) => r.meses.some((m) => m.ele[k] !== null)) : []), [r]);

  if (r) return <main className="pilha g" style={{ paddingBottom: 56 }}><section className="revela"><div className="estreito pilha">{exemplo && <p className="mini">Conversa inventada, só para você ver como funciona</p>}
    <h1 className="surge">{r.titulo}</h1><p className="lide">{r.frase}</p>
    <div className="abas corre" role="group" aria-label="Medida">{abas.map((k) => <button key={k} aria-pressed={k === medida} onClick={() => setMedida(k)}>{NOMES_MEDIDA[k]}</button>)}</div>
    <Linhas meses={r.meses} medida={medida} virada={r.virada} />{(medida === "carinho" || medida === "perguntas") && <p className="mini">{medida === "carinho" ? "Parte das mensagens com alguma palavra de carinho." : "Parte das mensagens que fazem uma pergunta."}</p>}<p className="mini">{r.total.toLocaleString("pt-BR")} mensagens, de {nomeMes(r.de)} a {nomeMes(r.ate)}</p></div></section>
    <div className="estreito pilha g">
      {r.dele.length > 0 && <section className="pilha"><h2>O que mudou nele</h2><p className="mini">Antes e depois {r.virada ? `de ${nomeMes(r.virada)}` : "da metade do período"}</p><Tabela l={r.dele} /></section>}
      {r.dela.length > 0 && <section className="pilha"><h2>O que mudou em você</h2><p>Vale olhar os dois lados. Às vezes um esfria porque sentiu o outro esfriar.</p><Tabela l={r.dela} /></section>}
      {r.apagadas.ele + r.apagadas.ela > 0 && <section className="pilha"><h2>Mensagens apagadas</h2><p>Ele apagou {r.apagadas.ele} e você apagou {r.apagadas.ela}. Quase sempre é erro de digitação, então não conclua nada só por isso.</p></section>}
      <section className="pilha"><h2>O que dizer a ele</h2><p className="fala-eu grande">{r.pergunta}</p><p className="suave">Fale da época e do que você sentiu. Mostrar gráfico ou porcentagem vira prova contra ele, e a conversa trava.</p></section>
      <section className="caixa"><h3>O que este raio-x não vê</h3><p>Ligações, áudios por dentro e o tempo que vocês passam juntos. Quem mora junto ou se vê mais costuma escrever menos. Ele mede a conversa, não o sentimento, e não detecta traição.</p></section>
      <p className="mini">Nada foi enviado nem salvo. Ao sair desta tela, o resultado some.{!exemplo && " Se ele mexe no seu celular, apague também o arquivo que você exportou."}</p>
      <div className="acoes"><button className="bt" onClick={zerar}>{exemplo ? "Usar a minha conversa" : "Analisar outra conversa"}</button></div></div></main>;

  if (msgs && nomes) return <main className="estreito quiz pilha g"><div className="pilha surge"><h1>Qual destes é você?</h1><p className="lide">{msgs.length.toLocaleString("pt-BR")} mensagens encontradas.</p></div>
    <div className="opcoes">{nomes.map((n, i) => <button className="op" key={n} onClick={() => mostrar(msgs, n, nomes[1 - i])}>{n}</button>)}</div><div><button className="bt liso" onClick={zerar}>Escolher outro arquivo</button></div></main>;

  return <main className="estreito quiz pilha g"><div className="pilha"><h1>Raio-X da conversa</h1><p className="lide">Suba a conversa de vocês no WhatsApp. O sistema mede a troca mês a mês e acha quando ela mudou.</p></div>
    <div className="pilha"><label className={`cta arquivo${lendo ? " lendo" : ""}`}><span>{lendo ? "Lendo a conversa…" : "Escolher a conversa"}</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20V5M6 11l6-6 6 6" /></svg></i><input ref={arq} type="file" accept=".txt,.zip,text/plain,application/zip" disabled={lendo} onChange={(e) => abrir(e.target.files?.[0])} /></label>
      {erro && <p className="erro" role="alert">{erro}</p>}<p><b>A conversa não sai do seu aparelho.</b> <span className="suave">Ela é lida aqui, na sua tela. Ninguém recebe, nem nós.</span></p>
      <div><button className="bt" onClick={ver}>Ver com uma conversa de exemplo</button></div></div>
    <section><h2 style={{ marginBottom: 10 }}>Como pegar o arquivo</h2>
      <details name="ap" open><summary>No iPhone</summary><ol className="passo-a"><li>Abra a conversa com ele e toque no nome, lá em cima.</li><li>Role até o fim e toque em “Exportar conversa”.</li><li>Escolha “Sem mídia” e depois “Salvar em Arquivos”.</li><li>Volte aqui e escolha o arquivo.</li></ol></details>
      <details name="ap"><summary>No Android</summary><ol className="passo-a"><li>Abra a conversa com ele e toque nos três pontos.</li><li>Toque em “Mais” e em “Exportar conversa”.</li><li>Escolha “Sem mídia” e salve no Drive ou nos arquivos.</li><li>Volte aqui e escolha o arquivo.</li></ol></details></section>
    <p className="mini">Use só uma conversa da qual você participa. Se a escolha do arquivo não abrir, abra este site no Chrome ou no Safari.</p></main>;
}
