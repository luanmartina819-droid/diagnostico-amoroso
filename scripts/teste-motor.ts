import assert from "node:assert/strict";
import { PERGUNTAS, type Respostas } from "../lib/quiz";
import { ITENS, MEDO, notasValidas, relatorioRelacao, revelacao } from "../lib/relacao";
import { ENSAIOS, balanca, comparar, conferir, MENSAGENS, entradaValida, leituraDiario } from "../lib/ferramentas";
import { analisar, conversaExemplo, lerConversa, participantes, textoDoArquivo } from "../lib/conversa";
import { deflateRawSync } from "node:zlib";
import { fechamento, missoes, placar } from "../lib/missoes";
import { respostasValidas } from "../lib/testes";
import { parcial, relatorio } from "../lib/motor";
import { gerarPdf, gerarPdfRelacao } from "../lib/pdf";
import { writeFileSync } from "node:fs";

const monta = (alto: boolean, ctx: Partial<Respostas> = {}) => ({
  ...Object.fromEntries(PERGUNTAS.map((q) => {
    if (q.bloco === "contexto") return [q.id, 0];
    const ps = q.opcoes.map((o) => o.p ?? 0);
    return [q.id, ps.indexOf(alto ? Math.max(...ps) : 0)];
  })), ...ctx } as Respostas);

async function main() {
  assert.equal(PERGUNTAS.length, 15);
  const max = monta(true), min = monta(false);
  const fora: unknown = { ...max, tempo: 9 };
  assert.ok(respostasValidas("ex", max) && !respostasValidas("ex", {}) && !respostasValidas("relacao", max) && !respostasValidas("ex", fora));
  assert.deepEqual([parcial(max).pontos, parcial(max).max, relatorio(max, "basico").faixa], [33, 33, "fortes"]);
  assert.deepEqual([parcial(min).pontos, relatorio(min, "basico").faixa, relatorio(min, "basico").sinais.length], [0, "poucos", 0]);
  // Limites exatos das faixas
  const com = (alvo: number) => {
    const r = { ...min }; let s = 0;
    for (const q of PERGUNTAS.filter((q) => q.bloco !== "contexto")) {
      const op = q.opcoes.map((o, i) => [o.p ?? 0, i]).filter(([p]) => p <= alvo - s).sort((a, b) => b[0] - a[0])[0];
      r[q.id] = op[1]; s += op[0];
    }
    assert.equal(s, alvo); return relatorio(r, "basico").faixa;
  };
  assert.deepEqual([10, 11, 21, 22].map(com), ["poucos", "mistos", "mistos", "fortes"]);
  // Pedido de distância, bloqueio ou namoro: nunca sugere contato, nem com pontuação máxima
  for (const ctx of [{ distancia: 1 }, { distancia: 2 }, { alguem: 1 }] as Partial<Respostas>[]) {
    const rel = relatorio(monta(true, ctx), "premium");
    assert.equal(rel.mensagens, null); assert.match(rel.plano!.titulo, /seguir em frente/);
  }
  assert.equal(relatorio(max, "premium").mensagens!.length, 4);
  assert.deepEqual([relatorio(max, "basico").plano, relatorio(max, "basico").mensagens], [null, null]);
  for (const [i, r] of [relatorio(max, "premium"), relatorio(min, "basico"), relatorio(monta(true, { distancia: 2 }), "premium")].entries()) {
    const pdf = await gerarPdf(r, new Date());
    if (process.env.SAIDA_PDF) writeFileSync(`${process.env.SAIDA_PDF}/exemplo-${i}.pdf`, pdf);
  }
  // "O que mudou nele?"
  const rel = (op: number, quando: number, ctx: Partial<Respostas> = {}) => ({ reacao: 0, fase: 0, palpite: 0,
    ...Object.fromEntries(ITENS.flatMap((i) => (op >= 2 ? [[i.id, op], [`${i.id}_quando`, quando]] : [[i.id, op]]))), ...ctx } as Respostas);
  assert.equal(ITENS.length, 16);
  assert.ok(ITENS.every((i, n) => i.bloco === ["comunicacao", "confianca", "transparencia", "conexao"][Math.floor(n / 4)]));
  assert.ok(respostasValidas("relacao", rel(3, 1)) && respostasValidas("relacao", rel(0, 0)) && !respostasValidas("ex", rel(3, 1)));
  assert.ok(!respostasValidas("relacao", rel(3, 1, { reacao: MEDO })) && !respostasValidas("relacao", rel(3, 6)) && !respostasValidas("relacao", rel(0, 0, { celular: 3 })));
  assert.deepEqual([0, 1, 2, 3].map((o) => revelacao(rel(o, 1)).pontos), [0, 0, 32, 48]); // "sempre foi assim" não pontua
  assert.match(revelacao(rel(2, 2)).titulo, /^Todas as 16 mudanças começaram na mesma época/);
  assert.match(revelacao(rel(2, 5)).titulo, /16 mudanças, sem data/);
  assert.match(revelacao(rel(0, 0)).titulo, /Nada parece novo/);
  assert.match(revelacao(rel(0, 0, { carinho: 2, carinho_quando: 0 })).titulo, /Uma mudança se destaca/);
  const misto = rel(0, 0, { fase: 3, reacao: 1, palpite: 2, carinho: 2, carinho_quando: 1, conversa: 3, conversa_quando: 2, resposta: 2, resposta_quando: 2, some: 2, some_quando: 2, repara: 2, repara_quando: 2, celular: 3, celular_quando: 3, irrita: 1, planos: 1 });
  const v = revelacao(misto);
  assert.deepEqual([v.titulo, v.virada, v.marcas[0].id], ["4 das 6 mudanças começaram na mesma época", 2, "carinho"]);
  assert.match(v.palpite!, /^Não foi o que você pensava/); assert.match(revelacao({ ...misto, palpite: 3 }).palpite!, /^Você acertou/);
  assert.deepEqual([relatorioRelacao(misto, "basico").conversa, relatorioRelacao(misto, "basico").plano], [null, null]);
  assert.ok(notasValidas([{ tipo: "sei", texto: "ok" }]) && !notasValidas([{ tipo: "toString", texto: "x" }]) && !notasValidas([{ tipo: "sei", texto: " " }]));
  const notas = notasValidas([{ tipo: "sei", texto: "Na terça ele chegou às 23h e não avisou 😢" }, { tipo: "percebo", texto: "Ele parece distante" }, { tipo: "esclarecer", texto: "Por que o horário do trabalho mudou?" }, { tipo: "sei", texto: "x".repeat(300) }])!;
  await gerarPdfRelacao(relatorioRelacao(misto, "premium"), notas, new Date()); // texto longo sem espaços não quebra o PDF
  for (const [n, r2] of [["relacao", misto], ["vazio", rel(0, 0)]] as const) {
    const pdf = await gerarPdfRelacao(relatorioRelacao(r2, "premium"), notas.slice(0, 3), new Date());
    if (process.env.SAIDA_PDF) writeFileSync(`${process.env.SAIDA_PDF}/${n}.pdf`, pdf);
  }
  assert.ok(ENSAIOS.every((e) => e.rodadas.length === 3 && e.rodadas.every((r) => r.opcoes.filter((o) => o.abre).length === 1)));
  assert.ok(MENSAGENS.every((m) => m.leituras.length === 3) && entradaValida({ nota: 3, fato: "" }) && !entradaValida({ nota: 4 }) && !entradaValida(null));
  const d = (n: number[]) => leituraDiario(n.map((nota, i) => ({ dia: `2026-01-${10 + i}`, nota, fato: "" })));
  assert.match(d([1]), /mais 5 dias/); assert.match(d([0, 0, 0, 2, 2, 2]), /melhores/); assert.match(d([3, 3, 3, 1, 1, 1]), /difíceis/); assert.match(d([1, 1, 1, 1, 1, 1]), /parecidos/);
  assert.deepEqual([[2,0,2,0,2,0,2,0],[0,2,0,2,0,2,0,2],[2,2,2,2,2,2,2,2],[0,0,0,0,0,0,0,0]].map((r) => balanca(r).titulo), ["Tem fato aí", "O medo está falando mais alto", "São os dois ao mesmo tempo", "Ainda é só uma sensação"]);
  assert.deepEqual([conferir("Você nunca me responde! Quem é ela??", 15).tipo, conferir("Você é um mentiroso", 15).tipo, conferir("Na quinta você sumiu. Fiquei preocupada. Queria entender o que aconteceu.", 15).tipo, conferir("quero morrer", 15).tipo], ["ajuste", "segure", "ok", "risco"]);
  assert.equal(conferir("Na quinta você sumiu. Fiquei preocupada. Queria entender.", 2).tipo, "ajuste");
  assert.deepEqual(comparar({ onde: "No trabalho", quem: "o João", hora: "22 horas", oque: "" }, { onde: "na casa do irmão", quem: "João e Ana", hora: "22h", oque: "jantou" }).map((c) => c.res), ["difere", "bate", "bate", "falta"]);
  for (const x of [misto, rel(0, 0), rel(2, 5), rel(3, 1, { reacao: 2 })]) { const l = missoes(x); assert.equal(l.length, 7); assert.ok(l.every((m) => !/undefined|null/.test(m.acao))); assert.deepEqual(l.map((m) => m.dele), [true, false, true, true, false, true, false]); }
  const f = (...n: number[]) => n.map((r) => ({ r, dia: "2026-01-01" }));
  assert.deepEqual([placar(f(0, 0, 1, 0)), placar([])], [{ sim: 2, total: 3 }, { sim: 0, total: 0 }]);
  assert.deepEqual([f(0, 1, 0, 0, 1, 2, 0), f(0, 0, 2, 2, 0, 2, 0), f(2, 0, 1, 1, 0, 2, 0)].map((x) => fechamento(x)[0]), ["Ele está tentando", "Ele tenta às vezes", "Nesta semana, só você tentou"]);
  // Raio-X
  const ex = conversaExemplo(Date.UTC(2026, 11, 28)), msgs = lerConversa(ex), rx = analisar(msgs, "Eu", "Ele");
  assert.deepEqual([rx.estado, rx.virada, rx.dela.filter((x) => x.pior).length < 2], ["esfriou", "2026-09", true]);
  assert.equal(analisar(msgs, "Ele", "Eu").virada === rx.virada && analisar(msgs, "Ele", "Eu").estado === "esfriou", false); // trocar os papéis muda o resultado
  // Mesma conversa no formato do iPhone, com segundos e marcas invisíveis; no formato americano; e com o tempo invertido
  const ios = ex.replace(/^(\S+) (\S+) - /gm, "\u200e[$1, $2:07] "), us = ex.replace(/^(\d+)\/(\d+)\/20(\d+) (\d+):(\d+) - /gm, (_, d, m, a, h, mi) => `${+m}/${+d}/${a}, ${+h % 12 || 12}:${mi}\u202f${+h < 12 ? "AM" : "PM"} - `);
  for (const f of [ios, us]) assert.deepEqual(analisar(lerConversa(f), "Eu", "Ele"), rx);
  const estavel = msgs.filter((m) => m.t < Date.UTC(2026, 8, 1)), re = analisar(estavel, "Eu", "Ele");
  assert.deepEqual([re.estado, re.virada], ["parecida", null]);
  const inv = msgs.map((m) => ({ ...m, t: Date.UTC(2026, 11, 28) + Date.UTC(2026, 2, 1) - m.t })).reverse();
  assert.equal(analisar(inv, "Eu", "Ele").estado, "melhorou");
  assert.equal(analisar(msgs.filter((m) => m.t < Date.UTC(2026, 4, 1)), "Eu", "Ele").estado, "curta");
  assert.throws(() => participantes(lerConversa("oi")), /Não reconheci/);
  assert.throws(() => participantes([...msgs, ...msgs.slice(0, 200).map((m) => ({ ...m, de: "Tia" }))]), /grupo/);
  assert.equal(lerConversa("01/02/2026 10:00 - As mensagens são protegidas.\n01/02/2026 10:01 - Ana: oi\nsegunda linha").map((m) => m.txt).join(), "oi\nsegunda linha");
  const zip = (t: string) => { const c = deflateRawSync(Buffer.from(t)), n = Buffer.from("_chat.txt"), l = Buffer.alloc(30), d = Buffer.alloc(46), e = Buffer.alloc(22);
    l.writeUInt32LE(0x04034b50, 0); l.writeUInt16LE(n.length, 26); d.writeUInt32LE(0x02014b50, 0); d.writeUInt16LE(8, 10); d.writeUInt32LE(c.length, 20); d.writeUInt16LE(n.length, 28); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(1, 10); e.writeUInt32LE(30 + n.length + c.length, 16);
    return new Blob([l, n, c, d, n, e]); };
  assert.equal(await textoDoArquivo(zip(ex)), ex);
  writeFileSync("/tmp/conversa-teste.txt", ios);
  console.log(rx.titulo, "|", rx.frase, rx.dele.map((x) => `${x.nome}: ${x.antes} > ${x.depois}`), rx.dela.length, rx.apagadas);
  console.log("Motor e PDF: tudo certo");
}
main();
