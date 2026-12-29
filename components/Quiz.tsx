"use client";
import { useEffect, useRef, useState } from "react";
import { PERGUNTAS, type Respostas } from "@/lib/quiz";
import { Barra } from "./Pecas";

const CHAVE = "quiz-ex";

export function Quiz({ enviar }: { enviar: (r: Respostas) => Promise<void> }) {
  const [i, setI] = useState(0);
  const [r, setR] = useState<Respostas>({});
  const [estado, setEstado] = useState<"" | "enviando" | "erro">("");
  const titulo = useRef<HTMLHeadingElement>(null);
  const travado = useRef(false);

  useEffect(() => { // volta de onde parou se a página recarregar
    try {
      const s = JSON.parse(sessionStorage.getItem(CHAVE) ?? "null");
      if (s && s.i < PERGUNTAS.length) { setI(s.i); setR(s.r); }
    } catch {}
  }, []);

  async function concluir(novo: Respostas) {
    setEstado("enviando");
    try { await enviar(novo); try { sessionStorage.removeItem(CHAVE); } catch {} }
    catch { setEstado("erro"); }
  }
  function ir(n: number, novo = r) {
    setI(n);
    try { sessionStorage.setItem(CHAVE, JSON.stringify({ i: n, r: novo })); } catch {}
    setTimeout(() => { titulo.current?.focus({ preventScroll: true }); scrollTo(0, 0); travado.current = false; });
  }
  function escolher(op: number) {
    if (travado.current) return; // toque duplo não pula pergunta
    travado.current = true;
    const novo = { ...r, [PERGUNTAS[i].id]: op };
    setR(novo);
    setTimeout(() => {
      if (i + 1 < PERGUNTAS.length) ir(i + 1, novo);
      else { travado.current = false; void concluir(novo); }
    }, 180);
  }

  if (estado) return <main className="quiz estreito pilha" aria-live="polite">
    {estado === "enviando" ? <h2>Montando seu resultado…</h2> : <>
      <h2>Não conseguimos salvar</h2><p>Confira sua internet. Suas respostas continuam aqui.</p>
      <button className="bt" onClick={() => concluir(r)}>Tentar de novo</button></>}
  </main>;

  const q = PERGUNTAS[i];
  return <main className="quiz estreito pilha">
    <Barra v={i + 1} max={PERGUNTAS.length} />
    <p className="mini">Pergunta {i + 1} de {PERGUNTAS.length}</p>
    <h2 tabIndex={-1} ref={titulo}>{q.texto}</h2>
    <div className="pilha" style={{ gap: 10 }}>
      {q.opcoes.map((o, n) => <button key={`${q.id}${n}`} className="op" aria-pressed={r[q.id] === n} onClick={() => escolher(n)}>{o.t}</button>)}
    </div>
    {i > 0 && <div><button className="bt liso" onClick={() => ir(i - 1)}>Voltar</button></div>}
  </main>;
}
