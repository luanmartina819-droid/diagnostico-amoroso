// Raio-X da conversa: lê o arquivo exportado do WhatsApp e mede a troca entre duas pessoas.
// Roda só no aparelho. Nenhuma função deste arquivo usa rede.
export type Msg = { t: number; de: string; txt: string };
export type Medida = "inicio" | "resposta" | "tamanho" | "carinho" | "perguntas" | "volume";
export type Mes = { chave: string; dias: number; ele: Record<Medida, number | null>; ela: Record<Medida, number | null> };
export type Fato = { medida: Medida; nome: string; antes: string; depois: string; pior: boolean };
export type RaioX = {
  total: number; de: string; ate: string; meses: Mes[]; estado: "esfriou" | "melhorou" | "parecida" | "curta";
  virada: string | null; titulo: string; frase: string; dele: Fato[]; dela: Fato[]; apagadas: { ele: number; ela: number }; pergunta: string;
};
export class ErroConversa extends Error {}

const MIN = 60000, H = 60 * MIN, DIA = 24 * H;
export function lerConversa(bruto: string): Msg[] {
  const linhas = bruto.replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").replace(/[\u202f\u00a0]/g, " ").split(/\r?\n/);
  const re = /^\[?(\d{1,4})[/.-](\d{1,2})[/.-](\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])?\.?\s?(?:m\.?)?\]?\s*(?:-\s)?(.*)$/i;
  const brutas: { n: number[]; pm: string; resto: string }[] = [];
  for (const l of linhas) {
    const m = l.match(re);
    if (m) brutas.push({ n: m.slice(1, 6).map(Number), pm: (m[6] ?? "").toLowerCase(), resto: m[7] });
    else if (brutas.length) brutas[brutas.length - 1].resto += `\n${l}`;
  }
  const mesPrimeiro = brutas.some((b) => b.n[1] > 12 && b.n[0] <= 12);
  return brutas.flatMap(({ n: [a, b, c, h, mi], pm, resto }) => {
    const p = resto.match(/^([^:\n]{1,60}): ?([\s\S]*)$/);
    if (!p) return []; // aviso do WhatsApp, sem autor
    const [ano, mes, dia] = a > 31 ? [a, b, c] : mesPrimeiro ? [c, a, b] : [c, b, a];
    const hora = pm === "p" && h < 12 ? h + 12 : pm === "a" && h === 12 ? 0 : h;
    const t = Date.UTC(ano < 100 ? 2000 + ano : ano, mes - 1, dia, hora, mi);
    return Number.isFinite(t) ? [{ t, de: p[1].trim(), txt: p[2].trim() }] : [];
  }).sort((x, y) => x.t - y.t);
}

/** Os dois participantes. Recusa grupos e conversas curtas demais. */
export function participantes(msgs: Msg[]): [string, string] {
  const c = new Map<string, number>();
  for (const m of msgs) c.set(m.de, (c.get(m.de) ?? 0) + 1);
  const l = [...c].sort((a, b) => b[1] - a[1]);
  if (!msgs.length) throw new ErroConversa("Não reconheci este arquivo. Use o que o WhatsApp cria em “Exportar conversa”.");
  if (l.length > 2 && l[2][1] > msgs.length * 0.02) throw new ErroConversa("Esta conversa parece ser de um grupo. Use a conversa só entre vocês dois.");
  if (l.length < 2 || msgs.length < 60) throw new ErroConversa("A conversa é muito curta para medir. São necessárias pelo menos 60 mensagens dos dois.");
  return [l[0][0], l[1][0]];
}

const APAGADA = /^(mensagem apagada|esta mensagem foi apagada|voc[eê] apagou esta mensagem|this message was deleted|you deleted this message)\.?$/i;
const MIDIA = /^<?.*(m[ií]dia oculta|media omitted|(imagem|v[ií]deo|[aá]udio|figurinha|gif|documento).*(ocult|omitid)).*>?$/i;
const CARINHO = /(\bamor\b|\bte amo\b|\bsaudades?\b|\bvida\b|\blind[ao]\b|\bbeijos?\b|\bbjs?\b|\bprincesa\b|\bmeu bem\b|\bmozao\b|\bmo\b|❤|😍|😘|🥰|💕|💖|💗)/u;
const simples = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const mediana = (l: number[]) => { const s = [...l].sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
const chaveMes = (t: number) => new Date(t).toISOString().slice(0, 7);
export const nomeMes = (k: string) => new Date(`${k}-15T12:00:00Z`).toLocaleDateString("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });

type Soma = { msgs: number; texto: number; palavras: number; carinho: number; perguntas: number; inicios: number; resp: number[]; apagadas: number };
const zero = (): Soma => ({ msgs: 0, texto: 0, palavras: 0, carinho: 0, perguntas: 0, inicios: 0, resp: [], apagadas: 0 });
const junta = (l: Soma[]) => l.reduce((a, b) => ({ msgs: a.msgs + b.msgs, texto: a.texto + b.texto, palavras: a.palavras + b.palavras, carinho: a.carinho + b.carinho, perguntas: a.perguntas + b.perguntas, inicios: a.inicios + b.inicios, resp: a.resp.concat(b.resp), apagadas: a.apagadas + b.apagadas }), zero());
function medidas(p: Soma, outro: Soma, dias: number): Record<Medida, number | null> {
  const ini = p.inicios + outro.inicios;
  return { inicio: ini >= 4 ? (100 * p.inicios) / ini : null, resposta: p.resp.length >= 5 ? mediana(p.resp) : null, tamanho: p.texto >= 10 ? p.palavras / p.texto : null,
    carinho: p.texto >= 10 ? (100 * p.carinho) / p.texto : null, perguntas: p.texto >= 10 ? (100 * p.perguntas) / p.texto : null, volume: dias ? p.msgs / dias : null };
}

export const NOMES_MEDIDA: Record<Medida, string> = { inicio: "Quem puxa conversa", resposta: "Tempo de resposta", tamanho: "Tamanho das mensagens", carinho: "Palavras de carinho", perguntas: "Interesse em perguntar", volume: "Mensagens por dia" };
const n1 = (v: number) => (v < 10 ? Math.round(v * 10) / 10 : Math.round(v)).toLocaleString("pt-BR");
export const mostra = (m: Medida, v: number) => m === "resposta" ? (v < 1 ? "menos de 1 min" : v < 60 ? `${Math.round(v)} min` : `${Math.floor(v / 60)}h${String(Math.round(v % 60)).padStart(2, "0")}`)
  : m === "inicio" ? `${Math.round(v)}%` : m === "tamanho" ? `${n1(v)} palavras` : m === "volume" ? `${n1(v)} por dia` : `${Math.round(v)}%`;

/** Positivo: melhorou. Negativo: piorou. Demorar mais para responder conta como piora. */
const variacao = (m: Medida, a: number | null, b: number | null) => {
  if (a === null || b === null) return null;
  const e = m === "resposta" ? 2 : m === "volume" ? 0.5 : m === "inicio" ? 5 : 1;
  const v = Math.log((b + e) / (a + e));
  return m === "resposta" ? -v : v;
};
const LIMIAR = Math.log(1.25);

export function analisar(msgs: Msg[], ela: string, ele: string): RaioX {
  const l = msgs.filter((m) => m.de === ela || m.de === ele), ini = l[0].t, fim = l[l.length - 1].t;
  const cx = new Map<string, { ele: Soma; ela: Soma }>();
  l.forEach((m, i) => {
    const k = chaveMes(m.t); if (!cx.has(k)) cx.set(k, { ele: zero(), ela: zero() });
    const s = cx.get(k)![m.de === ele ? "ele" : "ela"], ant = l[i - 1], gap = ant ? m.t - ant.t : Infinity;
    s.msgs++;
    if (APAGADA.test(m.txt)) s.apagadas++;
    else if (!MIDIA.test(m.txt)) { const x = simples(m.txt); s.texto++; s.palavras += x.split(/\s+/).filter(Boolean).length; if (CARINHO.test(x)) s.carinho++; if (m.txt.includes("?")) s.perguntas++; }
    // Depois de 8h de silêncio é um novo começo, a não ser que seja uma resposta atrasada a algo dito de dia.
    const hAnt = ant ? new Date(ant.t).getUTCHours() : 0, noite = hAnt >= 21 || hAnt < 6, troca = !!ant && ant.de !== m.de;
    if (gap >= DIA || (gap >= 8 * H && (!troca || noite))) s.inicios++;
    else if (troca) s.resp.push(gap / MIN);
  });
  // Dias de cada mês cobertos pela conversa: o primeiro e o último costumam vir pela metade.
  const lim = (k: string) => { const [a, m] = k.split("-").map(Number); return [Date.UTC(a, m - 1, 1), Date.UTC(a, m, 1)]; };
  const chaves = [...cx.keys()].sort().map((k) => { const [a, b] = lim(k); return { k, dias: Math.max(1, Math.round((Math.min(b, fim + 1) - Math.max(a, ini)) / DIA)) }; });
  const meses: Mes[] = chaves.map(({ k, dias }) => { const c = cx.get(k)!; return { chave: k, dias, ele: medidas(c.ele, c.ela, dias), ela: medidas(c.ela, c.ele, dias) }; });
  const validos = chaves.filter(({ k, dias }) => dias >= 7 && cx.get(k)!.ele.msgs + cx.get(k)!.ela.msgs >= 20);
  const lado = (p: typeof validos) => { const e = junta(p.map((x) => cx.get(x.k)!.ele)), a = junta(p.map((x) => cx.get(x.k)!.ela)), d = p.reduce((s, x) => s + x.dias, 0); return { ele: medidas(e, a, d), ela: medidas(a, e, d) }; };
  const M = Object.keys(NOMES_MEDIDA) as Medida[];

  const geral = junta([...cx.values()].map((c) => c.ele)), geralEla = junta([...cx.values()].map((c) => c.ela));
  const base = { total: l.length, de: chaveMes(ini), ate: chaveMes(fim), meses, apagadas: { ele: geral.apagadas, ela: geralEla.apagadas } };
  if (validos.length < 4) return { ...base, estado: "curta", virada: null, dele: [], dela: [], titulo: "Ainda não dá para achar a virada", frase: "São precisos pelo menos 4 meses de conversa. Abaixo você vê como está a troca entre vocês hoje.", pergunta: "Como você tem se sentido com a gente?" };

  let melhor = { k: 0, nota: 0 };
  for (let k = 2; k <= validos.length - 2; k++) {
    const a = lado(validos.slice(0, k)).ele, b = lado(validos.slice(k)).ele;
    const v = M.map((m) => variacao(m, a[m], b[m])).filter((x): x is number => x !== null).map((x) => Math.max(-1.5, Math.min(1.5, x)));
    const nota = (v.reduce((s, x) => s + x, 0) / Math.max(1, v.length)) * Math.sqrt((k * (validos.length - k)) / validos.length ** 2);
    if (Math.abs(nota) > Math.abs(melhor.nota)) melhor = { k, nota };
  }
  const corte = melhor.k || validos.length >> 1, antes = lado(validos.slice(0, corte)), depois = lado(validos.slice(corte));
  const fatos = (q: "ele" | "ela") => M.map((m) => ({ m, v: variacao(m, antes[q][m], depois[q][m]) })).filter((x) => x.v !== null && Math.abs(x.v) >= LIMIAR).sort((a, b) => Math.abs(b.v!) - Math.abs(a.v!))
    .map(({ m, v }): Fato => ({ medida: m, nome: NOMES_MEDIDA[m], antes: mostra(m, antes[q][m]!), depois: mostra(m, depois[q][m]!), pior: v! < 0 }));
  const dele = fatos("ele"), dela = fatos("ela"), pior = dele.filter((f) => f.pior).length, bom = dele.length - pior;
  const estado = pior >= 2 && pior > bom ? "esfriou" : bom >= 2 && bom > pior ? "melhorou" : "parecida";
  const mes = nomeMes(validos[corte].k), elaPior = dela.filter((f) => f.pior).length;
  return { ...base, estado, virada: estado === "parecida" ? null : validos[corte].k, dele, dela,
    titulo: estado === "esfriou" ? `A conversa mudou em ${mes}` : estado === "melhorou" ? `A conversa melhorou em ${mes}` : "A conversa continua parecida",
    frase: estado === "esfriou" ? (elaPior >= 2 ? `Desde então, ${pior} medidas dele caíram. As suas também: o esfriamento foi dos dois lados.` : `Desde então, ${pior} medidas dele caíram. Do seu lado, quase nada mudou.`)
      : estado === "melhorou" ? `Desde então, ${bom} medidas dele melhoraram.` : "Não há um mês em que tudo virou. Se algo incomoda você, pode estar fora das mensagens.",
    pergunta: estado === "esfriou" ? `Percebi que a gente conversa diferente desde ${mes}. Aconteceu algo com você nessa época?` : "Sinto que a gente mudou, mas não sei dizer o quê. Você também sente?" };
}

/** Lê .txt ou o .zip que o iPhone cria, sem biblioteca externa. */
export async function textoDoArquivo(f: Blob): Promise<string> {
  if (f.size > 80e6) throw new ErroConversa("O arquivo é muito grande. Exporte de novo e escolha “Sem mídia”.");
  const b = new Uint8Array(await f.arrayBuffer()), v = new DataView(b.buffer);
  if (b.length < 4 || v.getUint32(0, true) !== 0x04034b50) return new TextDecoder().decode(b);
  let p = b.length - 22;
  while (p >= 0 && v.getUint32(p, true) !== 0x06054b50) p--;
  if (p < 0) throw new ErroConversa("O arquivo veio incompleto. Exporte a conversa de novo.");
  let o = v.getUint32(p + 16, true);
  for (let i = v.getUint16(p + 10, true); i > 0; i--) {
    const nl = v.getUint16(o + 28, true), nome = new TextDecoder().decode(b.subarray(o + 46, o + 46 + nl));
    if (/\.txt$/i.test(nome)) {
      const metodo = v.getUint16(o + 10, true), tam = v.getUint32(o + 20, true), c = v.getUint32(o + 42, true);
      const ini = c + 30 + v.getUint16(c + 26, true) + v.getUint16(c + 28, true), dados = b.slice(ini, ini + tam);
      if (metodo === 0) return new TextDecoder().decode(dados);
      return new Response(new Blob([dados]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    }
    o += 46 + nl + v.getUint16(o + 30, true) + v.getUint16(o + 32, true);
  }
  throw new ErroConversa("Não achei a conversa dentro do arquivo. Exporte de novo e escolha “Sem mídia”.");
}

/** Conversa inventada para demonstração: 10 meses, com mudança no sétimo. */
export function conversaExemplo(fim = Date.now()): string {
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), um = (l: string[]) => l[Math.floor(r() * l.length)];
  const out: string[] = [], p2 = (n: number) => String(n).padStart(2, "0");
  const diz = (t: number, q: string, x: string) => { const d = new Date(t); out.push(`${p2(d.getUTCDate())}/${p2(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())} - ${q}: ${x}`); };
  const hoje = new Date(fim), ini = Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth() - 9, 1), vira = Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth() - 3, 1);
  for (let d = ini; d < fim - DIA; d += DIA) {
    const frio = d >= vira; let t = d + (8 + r() * 3) * H, ele = r() < (frio ? 0.2 : 0.55);
    for (let i = 0, n = frio ? 6 : 12; i < n; i++) {
      diz(t, ele ? "Ele" : "Eu", ele ? (frio ? um(["blz", "sim", "to ocupado", "depois vejo", "ok", "Mensagem apagada"]) : um(["bom dia amor, dormiu bem?", "to saindo do trabalho agora, quer que eu leve alguma coisa?", "saudade de você", "como foi a reunião hoje?", "vamos no cinema sábado?", "te amo ❤"]))
        : um(["bom dia amor, como você tá?", "chegou bem?", "to com saudade", "hoje foi corrido aqui no trabalho", "que horas você chega?", "te amo"]));
      ele = !ele; t += ele ? (frio ? 50 + r() * 90 : 3 + r() * 12) * MIN : (4 + r() * 12) * MIN;
    }
  }
  return out.join("\n");
}
