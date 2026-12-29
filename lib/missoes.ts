import { EPOCAS, ITENS, revelacao } from "./relacao";
import type { Respostas } from "./quiz";

export type Feita = { r: number; dia: string };
export type Missao = { titulo: string; acao: string; opcoes: [string, string, string]; leituras: [string, string, string]; dele: boolean };
export const LIMITE = { basico: 1, premium: 7 } as const;

/** Sete missões montadas com as respostas do mapa. `dele`: conta no placar de esforço. */
export function missoes(r: Respostas): Missao[] {
  const v = revelacao(r), topo = ITENS.filter((i) => r[i.id] >= 2).sort((a, b) => r[b.id] - r[a.id])[0];
  const epoca = v.virada !== null ? EPOCAS[v.virada].frase : v.marcas[0] ? EPOCAS[v.marcas[0].epoca].frase : "de quando vocês estavam bem";
  const calma = r.reacao === 2 ? " Se o tom subir, pare e deixe para outro dia." : "";
  return [
    { titulo: "A pergunta de um minuto", dele: true, acao: `Num momento calmo, pergunte só isto: “${topo?.perguntar ?? "Como você tem se sentido com a gente?"}” Depois fique em silêncio e espere.${calma}`,
      opcoes: ["Ele respondeu de verdade", "Respondeu por cima", "Fugiu ou se irritou"],
      leituras: ["Ele abriu uma porta. Não use o que ele contou contra ele depois, ou ela fecha.", "Ele ouviu, mas não quis entrar no assunto. A próxima missão ajuda você a chegar com mais contexto.", "O assunto incomoda. Isso não diz o motivo, mas mostra que perguntar de novo hoje não vai ajudar."] },
    { titulo: "A foto daquela época", dele: false, acao: `Abra a galeria do seu celular e veja as suas fotos ${epoca}. O que estava acontecendo na vida de vocês?`,
      opcoes: ["Achei um acontecimento", "Lembrei de várias coisas", "Não achei nada"],
      leituras: ["Anote no dossiê como fato. É por aí que a conversa deve começar, e não pelo celular dele.", "Pode ter sido acúmulo. Escolha a que mais pesou para você e deixe as outras de lado.", "Tudo bem. Talvez só ele saiba o que houve, e essa vira a sua próxima pergunta."] },
    { titulo: "Vinte minutos sem celular", dele: true, acao: "Convide ele para vinte minutos juntos, os dois sem celular. Vale café, caminhada ou só o sofá. Não fale do problema.",
      opcoes: ["Ele topou e foi bom", "Topou, mas ficou distante", "Não topou"],
      leituras: ["Ainda existe vontade de estar junto. Guarde o que funcionou e repita na semana que vem.", "O corpo estava lá e a cabeça não. Pergunte outro dia o que está pesando.", "Um não pode ser cansaço. Se ele recusar sempre, isso também é informação."] },
    { titulo: "Um elogio de verdade", dele: true, acao: "Diga uma coisa que você admira nele, específica e recente. Não espere nada em troca e não emende uma cobrança.",
      opcoes: ["Ele retribuiu", "Ficou sem jeito", "Nem ligou"],
      leituras: ["O carinho ainda circula entre vocês. Às vezes ele só estava esperando alguém começar.", "Sem jeito não é frieza. Muita gente desaprende a receber carinho quando a relação esfria.", "Dói, e é normal doer. Você fez a sua parte, e isso conta para a sua decisão."] },
    { titulo: "O dia é seu", dele: false, acao: "Faça hoje uma coisa que você gostava e deixou de fazer desde que tudo mudou. Sem ele e sem postar para ele ver.",
      opcoes: ["Fiz e me fez bem", "Fiz pensando nele", "Não consegui"],
      leituras: ["Isso é seu, com ou sem ele. Marque o próximo dia agora.", "Acontece. Mesmo assim você saiu do lugar, e na próxima fica mais leve.", "Sem culpa. Conte para uma amiga o que travou você. Se isso já dura semanas, um psicólogo pode ajudar."] },
    { titulo: "O pedido pequeno", dele: true, acao: `Peça uma coisa concreta para esta semana, como “janta comigo na quinta?” ou “me avisa quando for demorar?”. Uma só.${calma}`,
      opcoes: ["Ele topou e cumpriu", "Disse que ia ver", "Recusou"],
      leituras: ["Atitude vale mais do que promessa. Diga que você percebeu.", "Dê um prazo com carinho: “me fala até amanhã?”. Sem prazo, o “vou ver” vira nunca.", "Ele deixou claro o que não quer dar agora. Compare com o que você precisa."] },
    { titulo: "A sua resposta", dele: false, acao: "Sozinha, complete a frase no papel: “Daqui a 30 dias, eu quero que a gente…”. Leia em voz alta.",
      opcoes: ["Quero ficar e vejo ele tentar", "Quero ficar, mas só eu tento", "Não sei se quero ficar"],
      leituras: ["Conte para ele o que você escreveu. É um bom começo para os próximos 30 dias.", "Diga isso para ele com essas palavras, uma vez. Depois observe a atitude, não a promessa.", "Não precisa decidir hoje. Dúvida também é resposta, e você pode conversar com alguém de confiança."] },
  ];
}

/** Em quantas missões ele se aproximou, segundo o que ela contou. */
export function placar(feitas: Feita[]) {
  // A ordem de `dele` não depende das respostas.
  const dele = [true, false, true, true, false, true, false];
  const l = feitas.filter((_, i) => dele[i]);
  return { sim: l.filter((f) => f.r === 0).length, total: l.length };
}
export function fechamento(feitas: Feita[]) {
  const { sim } = placar(feitas);
  return sim >= 3 ? ["Ele está tentando", "Ele se aproximou em quase tudo o que você propôs. O que faltava talvez fosse alguém começar."]
    : sim >= 1 ? ["Ele tenta às vezes", "Teve resposta em parte das missões. Repita a que funcionou antes de cobrar as outras."]
    : ["Nesta semana, só você tentou", "Uma semana não define uma relação, mas mostra onde ela está hoje. Leve isso para a conversa."];
}
