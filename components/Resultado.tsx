import type { ReactNode } from "react";
import { AVISO, type Relatorio } from "@/lib/motor";
import { Barra } from "./Pecas";

const Nota = ({ r }: { r: Relatorio }) => <section className="nota">
  <h1 style={{ fontSize: "clamp(38px,9vw,60px)" }}>{r.titulo}</h1>
  <p>{r.frase}</p>
  {r.modo === "aberto" && <><p className="num">{r.pontos}<small> de {r.max} pontos</small></p><Barra v={r.pontos} max={r.max} /></>}
</section>;

const Apoio = () => <p className="mini">{AVISO} Se estiver difícil lidar com isso, o CVV atende de graça, 24 horas, pelo telefone 188.</p>;
export function ResultadoCompleto({ r, acoes }: { r: Relatorio; acoes: ReactNode }) {
  return <main className="estreito pilha g" style={{ paddingBlock: "8px 56px" }}>
    <Nota r={r} />
    <div className="acoes">{acoes}</div>
    <section className="pilha"><h2>O que isso quer dizer</h2>{r.resumo.slice(1).map((t) => <p key={t}>{t}</p>)}</section>
    <section className="pilha"><h2>Nota por área</h2>{r.blocos.map((b) => <div className="linha" key={b.nome}><b>{b.nome}</b><span>{b.pontos} de {b.max}</span><Barra v={b.pontos} max={b.max} /></div>)}</section>
    <section><h2 style={{ marginBottom: 14 }}>Sinais mais fortes</h2>
      {r.sinais.length ? r.sinais.map((s) => <div className="sinal" key={s.nome}><h3>{s.nome}</h3><p className="suave">{s.texto}</p></div>) : <p>Nenhum comportamento se destacou nas suas respostas.</p>}</section>
    {r.cautelas.length > 0 && <section><h2 style={{ marginBottom: 14 }}>O que pode ser só educação</h2>{r.cautelas.map((s) => <div className="sinal" key={s.nome}><h3>{s.nome}</h3><p className="suave">{s.texto}</p></div>)}</section>}
    {r.plano && <section><h2 style={{ marginBottom: 14 }}>{r.plano.titulo}</h2><ol className="dias">{r.plano.dias.map((d, i) => <li key={d.titulo}><b>Dia {i + 1}</b><div><h3>{d.titulo}</h3><p className="suave">{d.texto}</p></div></li>)}</ol></section>}
    {r.mensagens && <section className="pilha"><h2>Mensagens para adaptar</h2><p className="suave">Mande uma só. Se ela não responder, não insista.</p>{r.mensagens.map((m) => <div className="caixa" key={m.quando}><p className="mini">{m.quando}</p><p>{m.texto}</p></div>)}</section>}
    <Apoio />
  </main>;
}
