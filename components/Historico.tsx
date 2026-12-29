import type { ReactNode } from "react";
import { NOMES, resumoDe, type Teste } from "@/lib/testes";
import type { Respostas } from "@/lib/quiz";
import { Barra } from "./Pecas";

export type ItemHistorico = { id: string; teste: Teste; respostas: Respostas; criado_em: string };
export function Historico({ itens, abrir }: { itens: ItemHistorico[]; abrir: (id: string, c: ReactNode) => ReactNode }) {
  return <ul className="hist">{itens.map((a, i) => {
    const r = resumoDe(a.teste, a.respostas);
    const ant = itens.slice(i + 1).find((x) => x.teste === a.teste), antes = ant && resumoDe(ant.teste, ant.respostas); // compara só com o mesmo teste
    const d = antes ? r.pontos - antes.pontos : null;
    return <li key={a.id}>{abrir(a.id, <>
      <span className="mini" style={{ gridColumn: "1/-1", textAlign: "left" }}>{NOMES[a.teste]}</span>
      <b>{r.titulo}</b><span>{r.pontos} de {r.max}</span>
      <span className="mini">{new Date(a.criado_em).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Fortaleza" })}</span>
      <span className="mini">{d === null ? "" : d === 0 ? "Igual à anterior" : `${Math.abs(d)} ${Math.abs(d) === 1 ? "ponto" : "pontos"} a ${d > 0 ? "mais" : "menos"}`}</span>
      <Barra v={r.pontos} max={r.max} /></>)}</li>;
  })}</ul>;
}
