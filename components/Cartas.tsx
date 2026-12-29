"use client";
import { useState } from "react";
/** Cartas fechadas: cada uma abre com um toque, na ordem que a pessoa quiser. */
export function Cartas({ cartas }: { cartas: { frente: string; verso: string }[] }) {
  const [abertas, setAbertas] = useState<number[]>([]);
  return <section className="pilha"><h2>Abra suas cartas</h2><div className="cartas">{cartas.map((c, i) => {
    const a = abertas.includes(i);
    return <button key={c.frente} className={a ? "carta aberta" : "carta"} aria-expanded={a} onClick={() => !a && setAbertas([...abertas, i])}><b>{c.frente}</b><span aria-live="polite">{a ? c.verso : "Toque para abrir"}</span></button>;
  })}</div></section>;
}
