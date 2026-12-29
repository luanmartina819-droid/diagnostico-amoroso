"use client";
import { useState, type ReactNode } from "react";
import { LIMITE, fechamento, placar, type Feita, type Missao } from "@/lib/missoes";
import type { Plano } from "@/lib/config";

/** Sete cartas, uma por dia. Ela vira, faz na vida real e volta para contar. */
export function Missoes({ lista, inicial, plano, hoje, salvar, subir, semEspera = false }: {
  lista: Missao[]; inicial: Feita[]; plano: Plano; hoje: string; salvar: (r: number, n: number) => Promise<void>; subir: ReactNode; semEspera?: boolean;
}) {
  const [feitas, setFeitas] = useState(inicial), [virada, setVirada] = useState(false), [contando, setContando] = useState(false);
  const [estado, setEstado] = useState<"" | "indo" | "erro">(""), [lendo, setLendo] = useState<number | null>(null);
  const n = feitas.length, fim = n >= lista.length, espera = !semEspera && n > 0 && feitas[n - 1].dia === hoje;
  const pl = placar(feitas), trava = n >= LIMITE[plano];
  async function contar(r: number) {
    setEstado("indo");
    try { await salvar(r, n); setFeitas([...feitas, { r, dia: hoje }]); setLendo(n); setVirada(false); setContando(false); setEstado(""); } catch { setEstado("erro"); }
  }
  const m = lista[n], lida = lendo !== null ? lista[lendo] : null;
  return <section className="pilha missoes" id="missao"><h2>Quem está tentando?</h2>
    <p>{n ? "Uma missão por dia. Você faz, volta e conta. O placar mostra o esforço dele." : "O mapa mostrou o que mudou. Agora descubra se ele também quer consertar: são 7 missões, uma por dia."}</p>
    <ol className="trilha" aria-label={`${n} de ${lista.length} missões feitas`}>{lista.map((x, i) => <li key={x.titulo} className={i < n ? "ok" : i === n ? "agora" : ""}>{i + 1}</li>)}</ol>
    <div aria-live="polite">
      {lida ? <div className="missao lida surge"><p className="mini">{lida.titulo}</p><h3>{lida.opcoes[feitas[lendo!].r]}</h3><p>{lida.leituras[feitas[lendo!].r]}</p><button className="bt" onClick={() => setLendo(null)}>{fim ? "Ver o resultado da semana" : "Continuar"}</button></div>
      : fim ? <div className="missao fim surge"><h3>{fechamento(feitas)[0]}</h3><p>{fechamento(feitas)[1]}</p></div>
      : trava ? <div className="missao lida surge"><h3>Faltam {lista.length - n} missões</h3><p>A próxima é “{m.titulo}”. As outras seis e o resultado da semana estão no Premium.</p>{subir}</div>
      : espera ? <div className="missao lida"><p className="mini">Abre amanhã</p><h3>Missão {n + 1}</h3><p>Hoje você já fez a sua parte. Dê um tempo para a resposta dele aparecer.</p></div>
      : !virada ? <button className="missao fechada" onClick={() => setVirada(true)}><span>Missão {n + 1}</span><b>{n ? "Sua carta de hoje chegou" : "Vire a sua primeira carta"}</b><small>Toque para virar</small></button>
      : <div className="missao aberta"><p className="mini">Missão {n + 1}</p><h3>{m.titulo}</h3><p>{m.acao}</p>
          {!contando ? <button className="bt forte" onClick={() => setContando(true)}>Já fiz, quero contar</button>
            : <div className="opcoes surge"><b>O que aconteceu?</b>{m.opcoes.map((o, i) => <button key={o} className="op" disabled={estado === "indo"} onClick={() => contar(i)}>{o}</button>)}</div>}
          {!contando && <p className="mini">Sua carta fica guardada aqui. Volte quando fizer.</p>}
          {estado === "erro" && <p className="erro" role="alert">Não salvou. Tente de novo.</p>}</div>}
    </div>
    {pl.total > 0 && <div className="placar"><p><b>{pl.sim}</b> de {pl.total}</p><p>{pl.sim === 1 ? "vez em que ele se aproximou" : "vezes em que ele se aproximou"}, pelo que você contou</p></div>}
    <p className="mini">Nenhuma missão pede para vigiar ou testar ele. Se você sentir medo da reação dele, pare e ligue 180, grátis, 24 horas.</p></section>;
}
export function MissoesConectadas({ id, ...p }: { id: string; lista: Missao[]; inicial: Feita[]; plano: Plano; hoje: string }) {
  return <Missoes {...p} subir={<a className="bt" rel="nofollow" href="/comprar?teste=relacao&plano=premium">Liberar o Premium</a>} salvar={async (r, n) => {
    const x = await fetch("/api/missoes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, r, n }) });
    if (!x.ok) throw new Error();
  }} />;
}
