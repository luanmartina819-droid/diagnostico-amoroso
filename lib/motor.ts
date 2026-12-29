import { BLOCOS, PERGUNTAS, type Bloco, type Respostas } from "./quiz";
import type { Plano } from "./config";

export type Modo = "aberto" | "respeitar" | "comprometida";
export type Faixa = "poucos" | "mistos" | "fortes";
export type Dia = { titulo: string; texto: string };
export type Sinal = { nome: string; texto: string };
export type Relatorio = {
  modo: Modo; faixa: Faixa; titulo: string; frase: string; pontos: number; max: number; planoContato: boolean;
  blocos: { nome: string; pontos: number; max: number }[];
  resumo: string[]; sinais: Sinal[]; cautelas: Sinal[];
  plano: { titulo: string; dias: Dia[] } | null;
  mensagens: { quando: string; texto: string }[] | null;
};

export const AVISO = "Este resultado é uma interpretação das suas respostas, não uma certeza sobre o que ela sente. Só ela pode dizer isso.";

const TITULOS: Record<Faixa, [string, string]> = {
  poucos: ["Poucos sinais de saudade", "Pelo que você contou, ela parece estar seguindo a vida dela."],
  mistos: ["Sinais mistos", "Existe alguma ligação, mas boa parte também pode ser carinho ou educação."],
  fortes: ["Sinais fortes de ligação", "Vários comportamentos dela apontam que você ainda importa."],
};

function base(r: Respostas) {
  const notas = PERGUNTAS.filter((q) => q.bloco !== "contexto").map((q) => ({
    q, p: q.opcoes[r[q.id]].p ?? 0, max: Math.max(...q.opcoes.map((o) => o.p ?? 0)),
  }));
  const pontos = notas.reduce((s, n) => s + n.p, 0);
  const max = notas.reduce((s, n) => s + n.max, 0);
  const faixa: Faixa = pontos <= 10 ? "poucos" : pontos <= 21 ? "mistos" : "fortes";
  // Estas regras valem mais do que a pontuação.
  const modo: Modo = r.distancia === 1 || r.distancia === 2 ? "respeitar" : r.alguem === 1 ? "comprometida" : "aberto";
  let [titulo, frase] = TITULOS[faixa];
  if (modo === "respeitar") {
    titulo = "O pedido dela vem primeiro";
    frase = r.distancia === 2
      ? "Ela te bloqueou. Esse é o sinal mais claro de todos, e vale mais do que qualquer pontuação."
      : "Ela pediu distância. Esse é o sinal mais claro de todos, e vale mais do que qualquer pontuação.";
  } else if (modo === "comprometida") {
    titulo = "Ela está com outra pessoa";
    frase = "Mesmo que exista carinho, ela fez uma escolha. O melhor caminho agora é cuidar de você.";
  }
  const fortes = notas.filter((n) => n.p >= 2)
    .sort((a, b) => b.p - a.p || PERGUNTAS.indexOf(b.q) - PERGUNTAS.indexOf(a.q));
  return { notas, pontos, max, faixa, modo, titulo, frase, fortes, planoContato: modo === "aberto" && faixa !== "poucos" };
}

/** Resumo curto para o histórico. */
export function parcial(r: Respostas) {
  const { titulo, pontos, max } = base(r);
  return { titulo, pontos, max };
}

export function relatorio(r: Respostas, plano: Plano): Relatorio {
  const b = base(r);
  const blocos = (Object.keys(BLOCOS) as Bloco[]).map((k) => {
    const n = b.notas.filter((x) => x.q.bloco === k);
    return { nome: BLOCOS[k], pontos: n.reduce((s, x) => s + x.p, 0), max: n.reduce((s, x) => s + x.max, 0) };
  });
  const ord = [...blocos].sort((x, y) => y.pontos / y.max - x.pontos / x.max);
  const resumo = [b.frase];
  resumo.push([
    "O término é muito recente. No primeiro mês, os dois ainda agem pelo costume, então espere antes de tirar conclusões.",
    "Entre 1 e 6 meses, o costume já diminuiu. O que ela ainda faz hoje tende a ser escolha.",
    "Depois de 6 meses, manter contato é uma decisão. Por outro lado, a vida dela também já mudou.",
    "Depois de 1 ano, é comum sobrar carinho sem que exista vontade de voltar.",
  ][r.tempo]);
  resumo.push([
    "Como foi ela quem terminou, sentir falta não apaga o motivo. Se nada mudou, a conversa volta para o mesmo lugar.",
    "Como foi você quem terminou, ela pode estar esperando clareza. Só se aproxime se tiver certeza do que quer.",
    "Como foi decisão dos dois, vale lembrar do motivo antes de olhar para a saudade.",
  ][r.quem]);
  if (ord[0].pontos / ord[0].max > ord[2].pontos / ord[2].max) resumo.push(`O ponto mais forte é ${ord[0].nome.toLowerCase()} (${ord[0].pontos} de ${ord[0].max}). O mais fraco é ${ord[2].nome.toLowerCase()} (${ord[2].pontos} de ${ord[2].max}).`);
  if (r.distancia === 3) resumo.push("Ela desbloqueou você, o que pode ser curiosidade ou só o fim da raiva. Deixe o próximo passo com ela.");
  if (r.alguem === 2 && b.modo === "aberto") resumo.push("Você não sabe se ela está com alguém. Se descobrir que está, pare por aqui.");

  const premium = plano === "premium";
  return {
    modo: b.modo, faixa: b.faixa, titulo: b.titulo, frase: b.frase, pontos: b.pontos, max: b.max, planoContato: b.planoContato,
    blocos, resumo,
    sinais: b.fortes.slice(0, 3).map((n) => ({ nome: n.q.nome!, texto: n.q.sinal! })),
    cautelas: b.notas.filter((n) => n.p > 0).map((n) => ({ nome: n.q.nome!, texto: n.q.cautela! })),
    plano: premium ? (b.planoContato ? PLANO_CONTATO : PLANO_SEGUIR) : null,
    mensagens: premium && b.planoContato ? MENSAGENS : null,
  };
}

const PLANO_CONTATO = { titulo: "Plano de 7 dias: aproximação com respeito", dias: [
  { titulo: "Pare e observe", texto: "Não mande nada hoje. Escreva o motivo do término em uma frase, sem culpar ninguém." },
  { titulo: "Responda com sinceridade", texto: "Você quer ela de volta ou quer parar de sentir falta? São coisas diferentes. Anote a resposta." },
  { titulo: "Veja o que mudou", texto: "Liste o que está diferente em você desde o fim. Se a lista estiver vazia, comece por ela, não pela mensagem." },
  { titulo: "Cuide do seu dia", texto: "Encontre um amigo ou volte a algo que você deixou de lado. Você precisa ficar bem com qualquer resposta." },
  { titulo: "Mande uma mensagem", texto: "Uma só, leve e sem cobrança. Use um dos modelos abaixo e troque pelo seu jeito de falar." },
  { titulo: "Espere", texto: "Não mande outra para cobrar. Se ela não responder, isso também é uma resposta, e o contato para aqui." },
  { titulo: "Decida o próximo passo", texto: "Se a conversa fluiu, convide para um café e diga o que sente. Se não fluiu, siga em frente sem insistir." },
] };
const PLANO_SEGUIR = { titulo: "Plano de 7 dias: seguir em frente", dias: [
  { titulo: "Aceite o sinal", texto: "Não procure, não peça recado a amigos e não crie outro perfil. Respeitar também protege você." },
  { titulo: "Limpe o caminho", texto: "Silencie o perfil dela e guarde as conversas longe da tela inicial. Você não precisa apagar nada." },
  { titulo: "Escreva e não envie", texto: "Coloque no papel tudo o que queria dizer. Leia uma vez e guarde." },
  { titulo: "Fale com alguém", texto: "Chame um amigo ou parente e conte como você está de verdade." },
  { titulo: "Mexa na rotina", texto: "Troque o horário em que você mais pensa nela por outra atividade, de preferência fora de casa." },
  { titulo: "Lembre do todo", texto: "Escreva três coisas que não funcionavam. A saudade costuma mostrar só a parte boa." },
  { titulo: "Escolha uma meta sua", texto: "Defina algo para os próximos 30 dias que não tenha relação com ela, e dê o primeiro passo hoje." },
] };
const MENSAGENS = [
  { quando: "Para retomar de leve", texto: "Oi! Passei por um lugar que me lembrou de você e quis saber como você está. Sem pressa pra responder." },
  { quando: "Para reconhecer um erro", texto: "Oi. Pensei bastante e queria te pedir desculpa por como agi no final. Não precisa responder, só achei justo te dizer." },
  { quando: "Para convidar", texto: "Gostei de conversar com você esses dias. Topa um café essa semana? Se não quiser, tudo bem também." },
  { quando: "Para falar com clareza", texto: "Vou ser sincero: ainda gosto de você e queria conversar sobre a gente. Se você não sente o mesmo, eu respeito." },
];
