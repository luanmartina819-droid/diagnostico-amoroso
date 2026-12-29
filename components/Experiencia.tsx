"use client";
import { useEffect, useRef, useState } from "react";
import type { Respostas } from "@/lib/quiz";
import { EPOCAS, ESCALA, FASE, ITENS, MEDO, PALPITE, REACAO, marcasDe, type Cena } from "@/lib/relacao";
import { Mapa } from "./Mapa";
import { Seguranca } from "./Seguranca";

const CHAVE = "mapa-relacao";
// Alterna as áreas, para as cenas não ficarem repetitivas.
const CENAS = [0, 1, 2, 3].flatMap((n) => [0, 1, 2, 3].map((a) => ITENS[a * 4 + n]));
const PASSOS = [
  { id: "reacao", texto: REACAO.texto, opcoes: REACAO.opcoes, cena: null },
  { id: "fase", texto: FASE.texto, opcoes: FASE.opcoes, cena: null },
  { id: "palpite", texto: PALPITE.texto, opcoes: PALPITE.opcoes, cena: null },
  ...CENAS.map((i) => ({ id: i.id, texto: i.texto, opcoes: ESCALA.map((e) => e.t), cena: i.cena as Cena | null })),
];

function Quadro({ c }: { c: Cena }) {
  if (c.tipo === "chat") return <div className="cena">{c.linhas.map(([q, t], i) => <p key={i} className={`fala-${q}`} style={{ animationDelay: `${0.15 + i * 0.35}s` }}>{t}</p>)}</div>;
  if (c.tipo === "agenda") return <div className="cena">{c.itens.map(([d, t], i) => <p key={i} className="dia" style={{ animationDelay: `${0.15 + i * 0.35}s` }}><b>{d}</b><span>{t}</span></p>)}</div>;
  return <div className="cena tela"><p className="hora">{c.hora}</p><p className="fala-ele" style={{ animationDelay: ".35s" }}>{c.texto}</p><p className="fala-nota" style={{ animationDelay: ".7s" }}>{c.nota}</p></div>;
}

export function Experiencia({ enviar }: { enviar: (r: Respostas) => Promise<void> }) {
  const [i, setI] = useState(-1); // -1 é a abertura
  const [r, setR] = useState<Respostas>({});
  const [data, setData] = useState(false); // perguntando quando começou
  const [estado, setEstado] = useState<"" | "medo" | "enviando" | "erro">("");
  const titulo = useRef<HTMLHeadingElement>(null), travado = useRef(false);

  useEffect(() => { try { const s = JSON.parse(sessionStorage.getItem(CHAVE) ?? "null"); if (s && s.i < PASSOS.length) { setR(s.r); setI(s.i); } } catch {} }, []);
  useEffect(() => { titulo.current?.focus({ preventScroll: true }); }, [i, data]);

  function ir(n: number, novo = r) {
    setData(false); setI(n); scrollTo(0, 0); travado.current = false;
    try { sessionStorage.setItem(CHAVE, JSON.stringify({ i: n, r: novo })); } catch {}
  }
  async function concluir(novo: Respostas) {
    setEstado("enviando");
    try { await enviar(novo); try { sessionStorage.removeItem(CHAVE); } catch {} } catch { setEstado("erro"); }
  }
  const seguir = (novo: Respostas) => (i + 1 < PASSOS.length ? ir(i + 1, novo) : void concluir(novo));
  function escolher(op: number) {
    if (travado.current) return;
    const id = PASSOS[i].id;
    if (id === "reacao" && op === MEDO) { try { sessionStorage.removeItem(CHAVE); } catch {} setEstado("medo"); scrollTo(0, 0); return; }
    travado.current = true;
    const novo = { ...r };
    if (data) novo[`${id}_quando`] = op; else { novo[id] = op; delete novo[`${id}_quando`]; }
    setR(novo);
    try { navigator.vibrate?.(12); } catch {}
    setTimeout(() => {
      if (!data && PASSOS[i].cena && op >= 2) { setData(true); scrollTo(0, 0); travado.current = false; } else seguir(novo);
    }, data ? 550 : 200); // tempo para ver o ponto acender no mapa
  }

  if (estado === "medo") return <main className="quiz estreito pilha g"><Seguranca />
    <p className="caixa">Nada do que você respondeu foi enviado ou salvo. Se preferir, peça o dinheiro de volta pelo e-mail da compra.</p></main>;
  if (estado) return <main className="quiz estreito pilha" aria-live="polite">{estado === "enviando" ? <h2>Ligando os pontos…</h2>
    : <><h2>Não conseguimos salvar</h2><p>Confira sua internet. Suas respostas continuam aqui.</p><div><button className="bt" onClick={() => concluir(r)}>Tentar de novo</button></div></>}</main>;
  if (i < 0) return <main className="quiz estreito pilha g abertura"><h1>Ele não mudou de um dia para o outro</h1>
    <p>Você vai passar por 16 cenas. Quando algo for novo, marque quando começou. Cada resposta acende um ponto no seu mapa.</p>
    <p className="suave">Responda pelo que você viu, não pelo que você teme.</p>
    <button className="cta" onClick={() => ir(0)}><span>Começar meu mapa</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 12h17M14 6l6 6-6 6" /></svg></i></button></main>;

  const q = PASSOS[i], marcas = marcasDe(r), ops = data ? EPOCAS.map((e) => e.t) : q.opcoes, marcada = r[data ? `${q.id}_quando` : q.id];
  return <main className="exp">
    <div className="estreito pilha exp-corpo">
      <div className="tracos" role="img" aria-label={`Etapa ${i + 1} de ${PASSOS.length}`}>{PASSOS.map((p, n) => <i key={p.id} className={n < i ? "ok" : n === i ? "agora" : ""} />)}</div>
      {q.cena && !data && <Quadro key={q.id} c={q.cena} />}
      <h2 tabIndex={-1} ref={titulo}>{data ? "Quando você notou isso pela primeira vez?" : q.texto}</h2>
      <div className={`opcoes${data ? " duas" : ""}`}>{ops.map((t, n) => <button key={`${q.id}${data}${n}`} className="op" aria-pressed={marcada === n} onClick={() => escolher(n)}>{t}</button>)}</div>
      <div><button className="bt liso" onClick={() => (data ? setData(false) : ir(i - 1))}>Voltar</button></div>
    </div>
    {i > 2 && <div className="doca"><div className="estreito"><Mapa mini marcas={marcas} /></div></div>}
  </main>;
}
