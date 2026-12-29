"use client";
import { useState, type FormEvent } from "react";
import { CHECAGEM, PONTOS, balanca, comparar, conferir, type Comparacao, type Conferencia, type Versao } from "@/lib/ferramentas";
import { Barra } from "./Pecas";

/* Estas três ferramentas funcionam só no aparelho: nada do que ela escreve é enviado ou salvo. */
const SoAqui = () => <p className="mini">O que você escreve aqui não é enviado nem salvo.</p>;

export function Intuicao() {
  const [r, setR] = useState<number[]>([]), i = r.length;
  if (i < CHECAGEM.length) return <main className="estreito quiz pilha g"><div className="tracos" role="img" aria-label={`Etapa ${i + 1} de ${CHECAGEM.length}`}>{CHECAGEM.map((c, n) => <i key={c.t} className={n < i ? "ok" : n === i ? "agora" : ""} />)}</div>
    <div className="pilha"><p className="mini">Pense na dúvida que está na sua cabeça agora</p><h1 className="surge" key={i} aria-live="polite">{CHECAGEM[i].t}</h1></div>
    <div className="opcoes">{["Não", "Mais ou menos", "Sim"].map((t, v) => <button className="op" key={`${i}${t}`} onClick={() => setR([...r, v])}>{t}</button>)}</div>
    {i > 0 && <div><button className="bt liso" onClick={() => setR(r.slice(0, -1))}>Voltar</button></div>}</main>;
  const b = balanca(r);
  return <main className="estreito quiz pilha g"><div className="pilha surge"><h1>{b.titulo}</h1><p className="lide">{b.texto}</p></div>
    <section className="pilha">{([["Fato", b.fato], ["Medo", b.medo]] as const).map(([t, v]) => <div className="linha" key={t}><b>{t}</b><span>{v} de {b.max}</span><Barra v={v} max={b.max} /></div>)}</section>
    <section className="caixa"><h3>O que fazer agora</h3><p>{b.passo}</p></section>
    <p className="mini">Isto organiza o que você respondeu. Não é avaliação psicológica. Se a dúvida tira seu sono há semanas, um psicólogo pode ajudar.</p>
    <div><button className="bt" onClick={() => setR([])}>Refazer com outra dúvida</button></div></main>;
}

export function Mandar() {
  const [t, setT] = useState(""), [c, setC] = useState<Conferencia | null>(null);
  return <main className="estreito quiz pilha g"><div className="pilha"><h1>Antes de mandar</h1><p className="lide">Cole a mensagem que você quer enviar. Veja como ela vai soar.</p></div>
    <form className="pilha" onSubmit={(e: FormEvent) => { e.preventDefault(); if (t.trim()) setC(conferir(t, new Date().getHours())); }}>
      <label htmlFor="msg">Sua mensagem</label><textarea id="msg" rows={5} maxLength={1500} value={t} placeholder="Ex.: Você nunca me responde. Quem é ela?" onChange={(e) => { setT(e.target.value); setC(null); }} />
      <div><button className="bt forte" disabled={!t.trim()}>Conferir</button></div><SoAqui /></form>
    <div aria-live="polite">{c && (c.tipo === "risco"
      ? <section className="pilha surge"><h2>{c.titulo}</h2><p>O que você escreveu parece muito pesado para carregar sozinha. Você está pensando em se machucar? Fale com alguém agora: o CVV atende de graça, 24 horas, pelo 188. Se houver perigo neste momento, ligue 192.</p><div><a className="bt" href="tel:188">Ligar para 188</a></div></section>
      : <section className="pilha surge"><p className={`selo ${c.tipo}`}>{c.titulo}</p>
        {c.avisos.map((a) => <p className="caixa" key={a}>{a}</p>)}{c.bons.length > 0 && <div><h3>O que já está bom</h3><ul>{c.bons.map((x) => <li key={x}>{x}</li>)}</ul></div>}
        {c.tipo !== "ok" && <div className="pilha"><h3>Um jeito que abre a conversa</h3><p className="fala-eu grande">Na quinta você sumiu a noite toda. Eu fiquei preocupada. Queria entender o que aconteceu.</p><p className="suave">Um fato, um sentimento e um pedido. Troque pelo que aconteceu com você.</p></div>}</section>)}</div></main>;
}

const VAZIA: Versao = { onde: "", quem: "", hora: "", oque: "" };
const ROTULO = { bate: "Bate", difere: "Não bate", falta: "Só em uma" };
export function DuasVersoes() {
  const [a, setA] = useState(VAZIA), [b, setB] = useState(VAZIA), [c, setC] = useState<Comparacao[] | null>(null);
  const campos = (n: string, titulo: string, v: Versao, set: (v: Versao) => void) => <fieldset className="caixa versao"><legend>{titulo}</legend>{PONTOS.map((p) => <div key={p.id}><label htmlFor={n + p.id}>{p.t}</label><input id={n + p.id} type="text" autoComplete="off" maxLength={100} placeholder={`Ex.: ${p.ex}`} value={v[p.id]} onChange={(e) => { set({ ...v, [p.id]: e.target.value }); setC(null); }} /></div>)}</fieldset>;
  const dif = c?.filter((x) => x.res === "difere") ?? [], comuns = c?.filter((x) => x.res !== "falta").length ?? 0;
  return <main className="estreito quiz pilha g"><div className="pilha"><h1>Duas versões</h1><p className="lide">Ele contou a mesma história duas vezes? Coloque as duas lado a lado.</p></div>
    <form className="pilha" onSubmit={(e) => { e.preventDefault(); setC(comparar(a, b)); }}>{campos("a", "Na primeira vez, ele disse", a, setA)}{campos("b", "Depois, ele disse", b, setB)}<div><button className="bt forte">Comparar</button></div><SoAqui /></form>
    <div aria-live="polite">{c && <section className="pilha surge"><h2>{!comuns ? "Falta uma parte para comparar" : dif.length ? `${dif.length} de ${comuns} ${comuns === 1 ? "ponto" : "pontos"} não ${dif.length === 1 ? "bate" : "batem"}` : "As duas versões batem"}</h2>
      {!comuns && <p>Preencha o mesmo ponto nas duas versões.</p>}
      {c.map((x) => <div className={`par ${x.res}`} key={x.id}><p><b>{x.t}</b><em>{ROTULO[x.res]}</em></p><p>{x.a || "não contou"}</p><p>{x.b || "não contou"}</p></div>)}
      {dif.length > 0 && <><h3>Uma pergunta sem acusar</h3><p className="fala-eu grande">Fiquei confusa com uma coisa. Primeiro você falou “{dif[0].a}” e depois “{dif[0].b}”. Como foi mesmo?</p></>}
      {comuns > 0 && <p className="suave">A comparação olha as palavras, então o mesmo lugar escrito de dois jeitos pode aparecer como diferente. E memória falha: uma diferença pede pergunta, não é prova.</p>}</section>}</div></main>;
}
