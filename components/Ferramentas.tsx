"use client";
import { useState, type FormEvent } from "react";
import { ENSAIOS, HUMORES, MENSAGENS, hoje, leituraDiario, type Dia } from "@/lib/ferramentas";

export function Decifrar() {
  const [m, setM] = useState<number | null>(null), [n, setN] = useState(0);
  if (m === null) return <main className="estreito quiz pilha g"><div className="pilha"><h1>O que ele quis dizer?</h1><p className="lide">Toque na mensagem que você recebeu.</p></div>
    <div className="baloes">{MENSAGENS.map((x, i) => <button key={x.dele} className="fala-ele" onClick={() => { setM(i); setN(1); scrollTo(0, 0); }}>{x.dele}</button>)}</div></main>;
  const x = MENSAGENS[m];
  return <main className="estreito quiz pilha g" key={m}><p className="fala-ele grande">{x.dele}</p>
    <section className="pilha"><h2>Pode ser</h2>{x.leituras.map((l, i) => i < n ? <p className="caixa surge" key={l}>{l}</p>
      : i === n && <div key={l}><button className="bt" onClick={() => setN(n + 1)}>{n === 1 ? "Ver outra leitura" : "Ver a última leitura"}</button></div>)}</section>
    {n >= 3 && <><section className="pilha surge"><h2>Antes de concluir</h2><p>{x.naoConclua}</p></section>
      <section className="pilha surge"><h2>Uma resposta possível</h2><p className="fala-eu grande">{x.responda}</p></section>
      {x.alerta && <p className="caixa">{x.alerta}</p>}</>}
    <div><button className="bt liso" onClick={() => { setM(null); scrollTo(0, 0); }}>Escolher outra mensagem</button></div></main>;
}

export function Ensaio() {
  const [e, setE] = useState<number | null>(null), [i, setI] = useState(0), [esc, setEsc] = useState<number[]>([]);
  const comecar = (n: number | null) => { setE(n); setI(0); setEsc([]); scrollTo(0, 0); };
  if (e === null) return <main className="estreito quiz pilha g"><div className="pilha"><h1>Ensaie antes de falar</h1><p className="lide">Escolha como ele costuma reagir. Você responde e vê se a conversa abre ou trava.</p></div>
    <div className="opcoes">{ENSAIOS.map((x, n) => <button key={x.id} className="op" onClick={() => comecar(n)}>{x.nome}</button>)}</div>
    <p className="mini">É um treino com falas prontas, não uma previsão do que ele vai dizer. Se você tem medo da reação dele, não use: ligue 180.</p></main>;
  const rs = ENSAIOS[e].rodadas, fim = i >= rs.length, abriu = esc.filter((o, k) => rs[k].opcoes[o].abre).length;
  return <main className="estreito quiz pilha g"><div className="conversa">
    {rs.slice(0, i + 1).map((r, k) => <div key={k} className="pilha"><p className="fala-ele surge">{r.ele}</p>
      {esc[k] !== undefined && <><p className="fala-eu surge">{r.opcoes[esc[k]].t}</p><p className={`retorno surge ${r.opcoes[esc[k]].abre ? "abriu" : ""}`}><b>{r.opcoes[esc[k]].abre ? "A conversa abriu." : "A conversa travou."}</b> {r.opcoes[esc[k]].porque}</p></>}</div>)}</div>
    {!fim && esc[i] === undefined && <div className="opcoes">{rs[i].opcoes.map((o, k) => <button key={o.t} className="op" onClick={() => setEsc([...esc, k])}>{o.t}</button>)}</div>}
    {!fim && esc[i] !== undefined && <div className="acoes"><button className="bt" onClick={() => setI(i + 1)}>{i + 1 < rs.length ? "Continuar" : "Ver como foi"}</button><button className="bt liso" onClick={() => setEsc(esc.slice(0, -1))}>Tentar outra resposta</button></div>}
    {fim && <section className="pilha surge"><h2>{abriu === 3 ? "Você manteve a conversa aberta" : `A conversa abriu em ${abriu} de 3 momentos`}</h2><p>{abriu === 3 ? "Leve essas três ideias: um fato, um sentimento e um pedido pequeno." : "Refaça e procure as respostas com um fato, um sentimento ou um pedido pequeno."}</p>
      <div className="acoes"><button className="bt" onClick={() => comecar(e)}>Refazer</button><button className="bt" onClick={() => comecar(null)}>Outra reação</button></div></section>}</main>;
}

export function Diario({ inicial, salvar }: { inicial: Dia[]; salvar: (e: { nota: number; fato: string }) => Promise<void> }) {
  const h = hoje(), [dias, setDias] = useState(inicial), de = dias.find((d) => d.dia === h);
  const [nota, setNota] = useState<number | null>(de?.nota ?? null), [fato, setFato] = useState(de?.fato ?? ""), [estado, setEstado] = useState<"" | "indo" | "ok" | "erro">("");
  async function enviar(e: FormEvent) {
    e.preventDefault(); if (nota === null) return;
    setEstado("indo");
    try { await salvar({ nota, fato: fato.trim() }); setDias([...dias.filter((d) => d.dia !== h), { dia: h, nota, fato: fato.trim() }]); setEstado("ok"); } catch { setEstado("erro"); }
  }
  const ult = Array.from({ length: 14 }, (_, i) => { const t = new Date(`${h}T12:00:00Z`); t.setUTCDate(t.getUTCDate() - 13 + i); const k = t.toISOString().slice(0, 10); return { k, d: dias.find((x) => x.dia === k) }; });
  const br = (k: string) => k.split("-").reverse().slice(0, 2).join("/");
  return <main className="estreito quiz pilha g"><h1>Como foi hoje entre vocês?</h1>
    <form className="pilha" onSubmit={enviar}><div className="opcoes duas">{HUMORES.map((t, i) => <button type="button" key={t} className="op" aria-pressed={nota === i} onClick={() => { setNota(i); setEstado(""); }}>{t}</button>)}</div>
      <label htmlFor="fato">Um fato de hoje (opcional)</label><textarea id="fato" rows={2} maxLength={200} placeholder="Ex.: ele me chamou para dar uma volta" value={fato} onChange={(e) => { setFato(e.target.value); setEstado(""); }} />
      <div><button className="bt" disabled={nota === null || estado === "indo"}>{estado === "indo" ? "Salvando…" : de ? "Atualizar hoje" : "Salvar hoje"}</button></div>
      <p role="status">{estado === "ok" ? "Salvo. Volte amanhã." : estado === "erro" ? "Não salvou. Tente de novo." : ""}</p></form>
    <section className="pilha"><h2>Últimos 14 dias</h2><div className="colunas" role="img" aria-label={ult.filter((x) => x.d).map((x) => `${br(x.k)}: ${HUMORES[x.d!.nota]}`).join(", ") || "Nenhum dia anotado"}>{ult.map(({ k, d }) => <i key={k} className={d ? "" : "vazia"} style={{ height: `${d ? 25 + d.nota * 25 : 6}%` }} />)}</div>
      <div className="pontas mini"><span>{br(ult[0].k)}</span><span>hoje</span></div><p className="lide">{leituraDiario(dias)}</p></section>
    {dias.some((d) => d.fato) && <section><h2 style={{ marginBottom: 14 }}>O que você anotou</h2>{[...dias].sort((a, b) => b.dia.localeCompare(a.dia)).filter((d) => d.fato).slice(0, 14).map((d) => <div className="sinal" key={d.dia}><p className="mini">{br(d.dia)}, {HUMORES[d.nota].toLowerCase()}</p><p>{d.fato}</p></div>)}</section>}</main>;
}
export const DiarioConectado = ({ inicial }: { inicial: Dia[] }) => <Diario inicial={inicial} salvar={async (e) => {
  const r = await fetch("/api/diario", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e) });
  if (!r.ok) throw new Error();
}} />;
