import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { NOME } from "./config";
import { AVISO, type Relatorio } from "./motor";
import { AVISO_RELACAO, EPOCAS, TIPOS_NOTA, type Nota, type RelatorioRelacao } from "./relacao";

const ROXO = rgb(0.29, 0.07, 0.6), ROSA = rgb(0.86, 0.05, 0.72), VERMELHO = rgb(0.86, 0.14, 0.2), TINTA = rgb(0.1, 0.06, 0.16), CINZA = rgb(0.4, 0.36, 0.46), CLARO = rgb(0.92, 0.89, 0.96);
const L = 595, A = 842, M = 52;

// A fonte padrão do PDF não tem emojis nem alguns símbolos: eles são retirados do texto da pessoa.
const limpo = (t: string) => t.replace(/[^\x20-\x7e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac]/g, " ").replace(/\s+/g, " ").trim();

async function folha(data: Date, cor: ReturnType<typeof rgb>) {
  const doc = await PDFDocument.create();
  doc.setTitle(`${NOME}: resultado`); doc.setLanguage("pt-BR");
  const n = await doc.embedFont(StandardFonts.Helvetica), b = await doc.embedFont(StandardFonts.HelveticaBold);
  let pg = doc.addPage([L, A]), y = A - 150;

  const quebra = (t: string, f: PDFFont, s: number, w: number) => {
    const out: string[] = []; let l = "";
    for (const p of limpo(t).split(" ").flatMap((x) => x.match(/.{1,60}/g) ?? [])) {
      const c = l ? `${l} ${p}` : p;
      if (f.widthOfTextAtSize(c, s) > w && l) { out.push(l); l = p; } else l = c;
    }
    return [...out, l];
  };
  const cabe = (h: number) => { if (y - h < 64) { pg = doc.addPage([L, A]); y = A - 64; } };
  const texto = (t: string, o: { f?: PDFFont; s?: number; cor?: ReturnType<typeof rgb>; x?: number; depois?: number } = {}) => {
    const { f = n, s = 11, cor = TINTA, x = M, depois = 8 } = o;
    for (const l of quebra(t, f, s, L - M - x)) { cabe(s * 1.45); y -= s * 1.45; pg.drawText(l, { x, y, size: s, font: f, color: cor }); }
    y -= depois;
  };
  const secao = (t: string) => { cabe(90); y -= 14; texto(t, { f: b, s: 15, cor: ROXO, depois: 6 }); };
  const item = (t: string, d: string) => { cabe(56); texto(t, { f: b, depois: 0 }); texto(d, { depois: 9 }); };

  pg.drawRectangle({ x: 0, y: A - 118, width: L, height: 118, color: rgb(0.06, 0.01, 0.13) });
  pg.drawRectangle({ x: 0, y: A - 122, width: L, height: 4, color: cor });
  pg.drawText(NOME, { x: M, y: A - 58, size: 24, font: b, color: rgb(1, 1, 1) });
  pg.drawText(`Análise feita em ${data.toLocaleDateString("pt-BR", { timeZone: "America/Fortaleza" })}`, { x: M, y: A - 82, size: 11, font: n, color: rgb(0.85, 0.75, 0.95) });

  const barras = (titulo: string, l: { nome: string; pontos: number; max: number }[]) => {
    secao(titulo);
    for (const k of l) {
      cabe(34); y -= 16;
      pg.drawText(k.nome, { x: M, y, size: 11, font: b, color: TINTA });
      const v = `${k.pontos} de ${k.max}`;
      pg.drawText(v, { x: L - M - n.widthOfTextAtSize(v, 11), y, size: 11, font: n, color: CINZA });
      y -= 12; const w = L - 2 * M;
      pg.drawRectangle({ x: M, y, width: w, height: 6, color: CLARO });
      if (k.pontos) pg.drawRectangle({ x: M, y, width: (w * k.pontos) / k.max, height: 6, color: cor });
    }
    y -= 6;
  };
  const fim = async (...avisos: string[]) => {
    y -= 8; cabe(70);
    avisos.forEach((t) => texto(t, { s: 9.5, cor: CINZA, depois: 4 }));
    const ps = doc.getPages();
    ps.forEach((p, i) => p.drawText(`${i + 1} de ${ps.length}`, { x: L - M - 32, y: 32, size: 9, font: n, color: CINZA }));
    return doc.save();
  };
  return { texto, secao, item, barras, fim, b };
}

export async function gerarPdf(r: Relatorio, data: Date) {
  const { texto, secao, item, barras, fim, b } = await folha(data, ROSA);
  texto(r.titulo, { f: b, s: 22, depois: 2 });
  texto(`${r.pontos} de ${r.max} pontos`, { f: b, s: 13, cor: ROSA, depois: 10 });
  r.resumo.forEach((t) => texto(t));

  barras("Nota por área", r.blocos);
  secao("Sinais mais fortes");
  if (r.sinais.length) r.sinais.forEach((s) => item(s.nome, s.texto)); else texto("Nenhum comportamento se destacou nas suas respostas.");
  if (r.cautelas.length) { secao("O que pode ser só educação"); r.cautelas.forEach((s) => item(s.nome, s.texto)); }
  if (r.plano) { secao(r.plano.titulo); r.plano.dias.forEach((d, i) => item(`Dia ${i + 1}: ${d.titulo}`, d.texto)); }
  if (r.mensagens) { secao("Mensagens para adaptar"); r.mensagens.forEach((m) => item(m.quando, m.texto)); }
  return fim(AVISO, "Se estiver difícil lidar com isso, o CVV atende de graça, 24 horas, pelo telefone 188.");
}

export async function gerarPdfRelacao(r: RelatorioRelacao, notas: Nota[], data: Date) {
  const { texto, secao, item, barras, fim, b } = await folha(data, VERMELHO);
  texto(r.titulo, { f: b, s: 22, depois: 6 });
  texto(r.frase);
  if (r.marcas.length) {
    secao("Seu mapa, do mais antigo ao mais recente");
    EPOCAS.forEach((e, k) => { const l = r.marcas.filter((m) => m.epoca === k); if (l.length) item(`${e.t}${k === r.virada ? " (ponto de virada)" : ""}`, l.map((m) => m.nome).join("; ") + "."); });
    if (r.primeiro) texto(r.primeiro);
    if (r.palpite) item("Seu palpite", r.palpite);
    secao("O que isso quer dizer");
  }
  r.resumo.forEach((t) => texto(t));
  barras("Mudança por área", r.areas);
  secao("O que mudou");
  if (r.mudou.length) r.mudou.forEach((m) => item(m.nome, `${m.texto} Outra explicação: ${m.outra}`)); else texto("Você não marcou nenhuma mudança nova.");
  if (r.jeito.length) { secao("O que sempre foi assim"); texto(`${r.jeito.join("; ")}.`); }
  if (r.conversa) { secao("Roteiro da conversa"); r.conversa.passos.forEach((p, i) => item(`${i + 1}. ${p.nome}`, p.texto)); secao("Perguntas para o seu caso"); r.conversa.perguntas.forEach((p) => texto(`• ${p}`)); }
  for (const t of Object.keys(TIPOS_NOTA) as Nota["tipo"][]) {
    const l = notas.filter((x) => x.tipo === t);
    if (r.conversa && l.length) { secao(`Dossiê: ${TIPOS_NOTA[t].toLowerCase()}`); l.forEach((x) => texto(`• ${x.texto}`)); }
  }
  if (r.plano) { secao("Plano de 7 dias"); r.plano.forEach((d, i) => item(`Dia ${i + 1}: ${d.nome}`, d.texto)); }
  return fim(AVISO_RELACAO, "Se em algum momento você sentir medo dele, ligue 180. É grátis e funciona 24 horas.");
}
