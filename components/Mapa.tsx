import { EPOCAS, ITENS, type Marca } from "@/lib/relacao";

const X = [38, 104, 170, 236, 302];
/** Linha do tempo: cada ponto é uma mudança, e os que começaram juntos ficam ligados. */
export function Mapa({ marcas, virada = null, mini = false }: { marcas: Marca[]; virada?: number | null; mini?: boolean }) {
  const passo = mini ? 3.6 : 15, topo = mini ? 12 : 24, base = topo + 15 * passo + (mini ? 12 : 24);
  const p = marcas.map((m) => { const i = ITENS.findIndex((x) => x.id === m.id); return { ...m, x: X[m.epoca] + (i % 2 ? 11 : -11), y: topo + i * passo }; }).sort((a, b) => a.y - b.y);
  return <svg className={`mapa${mini ? " mini-mapa" : ""}`} viewBox={`0 0 340 ${base + 24}`} role="img"
    aria-label={marcas.length ? `Mapa: ${marcas.map((m) => `${m.nome}, ${EPOCAS[m.epoca].t.toLowerCase()}`).join("; ")}` : "Mapa ainda vazio"}>
    {virada !== null && <rect x={X[virada] - 32} y="0" width="64" height={base + 24} rx="10" className="virada" />}
    <path d={`M6 ${base}H334`} className="eixo" />
    {EPOCAS.slice(0, 5).map((e, i) => <g key={i}><path d={`M${X[i]} ${base - 4}v8`} className="eixo" /><text x={X[i]} y={base + 19} textAnchor="middle">{e.curto}</text></g>)}
    {X.map((_, e) => { const l = p.filter((m) => m.epoca === e); return l.length > 1 && <polyline key={e} points={l.map((m) => `${m.x},${m.y}`).join(" ")} className={`fio${e === virada ? " forte" : ""}`} pathLength={1} />; })}
    {p.map((m) => <g key={m.id} className={`marca-p${virada !== null && m.epoca !== virada ? " fraca" : ""}`} style={{ animationDelay: mini ? "0s" : `${0.25 * m.n}s` }}>
      <circle cx={m.x} cy={m.y} r={mini ? 5 : 11} />{!mini && <text x={m.x} y={m.y + 4.5} textAnchor="middle">{m.n}</text>}</g>)}
  </svg>;
}
