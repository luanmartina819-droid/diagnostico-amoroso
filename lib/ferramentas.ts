/* ---------- Decifrar mensagem ---------- */
export type Mensagem = { dele: string; leituras: string[]; naoConclua: string; responda: string; alerta?: string };
export const MENSAGENS: Mensagem[] = [
  { dele: "blz", leituras: ["Está ocupado e respondeu no automático", "Leu, concordou e achou que bastava", "Está chateado e não quer puxar assunto"], naoConclua: "Uma resposta curta não mede carinho. O que conta é a mudança em relação ao jeito que ele escrevia.", responda: "Blz de tudo certo ou blz de cansado? Rs" },
  { dele: "depois a gente conversa", leituras: ["Não sabe o que dizer agora", "Tem medo de virar briga", "Está adiando para o assunto morrer"], naoConclua: "Adiar não é confessar. Mas adiar sempre também é uma resposta.", responda: "Pode ser. Hoje depois do jantar ou amanhã cedo, qual é melhor para você?" },
  { dele: "nada não", leituras: ["Tem algo, mas acha que você não vai gostar", "Ainda está entendendo o que sente", "Não é nada mesmo e ele só está quieto"], naoConclua: "Insistir na hora costuma fechar mais a porta.", responda: "Tá bom. Se virar alguma coisa, eu quero ouvir, sem briga." },
  { dele: "tô cansado", leituras: ["Está cansado de verdade", "Quer ficar em silêncio um pouco", "Está evitando um momento a dois"], naoConclua: "Uma semana de cansaço é rotina. Dois meses pedem conversa.", responda: "Descansa. No sábado eu queria um tempo só nosso, topa?" },
  { dele: "é só uma amiga", leituras: ["É só uma amiga", "Sentiu cobrança e se defendeu", "Existe uma proximidade que ele não quis contar"], naoConclua: "A frase não prova nada para nenhum lado. Repare se ele fala dela com naturalidade depois.", responda: "Tudo bem. Só achei estranho você não ter comentado. Me conta dela?" },
  { dele: "faz o que você quiser", leituras: ["Está magoado e não disse", "Quer encerrar a discussão", "Realmente deixa a escolha com você"], naoConclua: "Raramente é permissão. Quase sempre é o fim da paciência naquele momento.", responda: "Eu quero decidir com você. O que te incomoda nisso?" },
  { dele: "preciso de um tempo", leituras: ["Está confuso com a relação", "Está sobrecarregado com outra coisa", "Quer terminar e não sabe como falar"], naoConclua: "Tempo sem combinado vira angústia. Peça um prazo, não uma explicação.", responda: "Eu respeito. Quando a gente volta a conversar, domingo?" },
  { dele: "para de drama", leituras: ["Não soube lidar com o que você sente", "Quer mudar de assunto", "Tem o costume de diminuir o que você fala"], naoConclua: "O que você sente não precisa da aprovação dele para existir.", responda: "Não é drama para mim. Queria que você me ouvisse por dois minutos.", alerta: "Se ele sempre faz você duvidar do que sente, humilha ou assusta você, isso não é um mal-entendido. O 180 orienta de graça, 24 horas." },
  { dele: "[visualizou e não respondeu]", leituras: ["Leu no meio de outra coisa e esqueceu", "Não sabe o que responder", "Não quer falar agora"], naoConclua: "Uma vez é distração. Compare com o que era normal entre vocês.", responda: "Me responde quando puder, é importante para mim." },
  { dele: "você tá vendo coisa", leituras: ["Acha mesmo que é um engano", "Ficou na defensiva", "Não quer entrar no assunto"], naoConclua: "Ele discordar não prova que você está errada, nem que está certa. Volte para um fato.", responda: "Pode ser. Me ajuda a entender o que aconteceu na terça, então?", alerta: "Se ele faz isso sempre e você já não confia na própria memória, converse com alguém de fora. O 180 orienta de graça, 24 horas." },
];

/* ---------- Ensaio da conversa ---------- */
export type Resposta = { t: string; abre: boolean; porque: string };
export type Rodada = { ele: string; opcoes: Resposta[] };
export const ENSAIOS: { id: string; nome: string; rodadas: Rodada[] }[] = [
  { id: "foge", nome: "Ele foge do assunto", rodadas: [
    { ele: "Ih, lá vem. Agora não, tô vendo o jogo.", opcoes: [
      { t: "Você nunca tem tempo para mim!", abre: false, porque: "“Nunca” convida ele a discutir a palavra, e não o que você sente." },
      { t: "Tudo bem. Quando acabar, quero 20 minutos com você.", abre: true, porque: "Você respeitou o momento e marcou a hora. Fica difícil fugir sem dizer não." },
      { t: "Deixa pra lá, então.", abre: false, porque: "O assunto morre e a mágoa fica com você." }] },
    { ele: "Tá. O que foi? Não tem nada acontecendo.", opcoes: [
      { t: "Desde o mês passado a gente quase não conversa. Senti sua falta.", abre: true, porque: "Você trouxe um fato, uma época e um sentimento. Não tem acusação para rebater." },
      { t: "Tem sim e você sabe muito bem.", abre: false, porque: "Ele vai se defender de algo que você nem falou." },
      { t: "Quem é ela?", abre: false, porque: "Sem um fato na mão, a conversa vira só negação." }] },
    { ele: "Sei lá... tô com a cabeça cheia.", opcoes: [
      { t: "Cheia de quê? Fala logo.", abre: false, porque: "A porta tinha aberto um pouco. A pressa fecha de novo." },
      { t: "Todo mundo tem problema.", abre: false, porque: "Ele aprende que contar não adianta." },
      { t: "Obrigada por me contar. O que está pesando mais?", abre: true, porque: "Você acolheu e fez uma pergunta só. Agora espere em silêncio." }] }] },
  { id: "irrita", nome: "Ele se irrita", rodadas: [
    { ele: "De novo esse assunto? Que saco.", opcoes: [
      { t: "Não quero brigar. Queria entender uma coisa que me deixou triste.", abre: true, porque: "Você disse a intenção antes do tema. Isso baixa a guarda." },
      { t: "Se você se irritou é porque tem culpa.", abre: false, porque: "Irritação não é prova, e agora a briga é sobre isso." },
      { t: "Você que começou!", abre: false, porque: "Vira disputa de quem errou primeiro." }] },
    { ele: "Você só sabe cobrar.", opcoes: [
      { t: "E você só sabe mentir.", abre: false, porque: "Resposta à altura, conversa no chão." },
      { t: "Entendo que pareceu cobrança. O que eu quero é estar mais perto de você.", abre: true, porque: "Você reconheceu o que ele ouviu e trocou a cobrança por um pedido." },
      { t: "[Ficar em silêncio e sair]", abre: false, porque: "Sair pode ser bom se o tom subir. Só avise que volta: “vou respirar e a gente continua”." }] },
    { ele: "Tá, fala. O que você quer?", opcoes: [
      { t: "Quero que você mude.", abre: false, porque: "É grande demais. Ele não sabe por onde começar." },
      { t: "Quero jantar com você duas vezes na semana, sem celular.", abre: true, porque: "Um pedido pequeno, claro e fácil de cumprir." },
      { t: "Nada, você não ia entender.", abre: false, porque: "Ele perguntou. Era a sua chance de pedir." }] }] },
  { id: "nega", nome: "Ele nega tudo", rodadas: [
    { ele: "Não mudou nada, é coisa da sua cabeça.", opcoes: [
      { t: "Pode ser que para você não. Para mim, a gente parou de se falar à noite.", abre: true, porque: "Você não brigou pela verdade. Mostrou o que viu." },
      { t: "Então eu sou louca?", abre: false, porque: "A conversa passa a ser sobre você, e não sobre a mudança." },
      { t: "Mudou sim, todo mundo percebeu.", abre: false, porque: "Trazer plateia faz ele se sentir julgado." }] },
    { ele: "Você tá procurando problema.", opcoes: [
      { t: "Vou achar mesmo.", abre: false, porque: "Vira ameaça, e ele passa a se esconder mais." },
      { t: "Estou procurando a gente. Sinto falta de como era.", abre: true, porque: "Você tirou o foco da investigação e colocou na relação." },
      { t: "Então me dá o seu celular.", abre: false, porque: "Mesmo que ele entregue, a confiança não volta por aí." }] },
    { ele: "E o que você quer que eu faça?", opcoes: [
      { t: "Você é que tem que saber.", abre: false, porque: "Ele perguntou de verdade. Adivinhação só frustra os dois." },
      { t: "Me conta, uma vez por semana, como você está de verdade.", abre: true, porque: "É concreto e abre espaço para o que ele ainda não disse." },
      { t: "Quero que você admita.", abre: false, porque: "Exigir confissão trava. A pergunta certa traz mais." }] }] },
];

/* ---------- Diário ---------- */
export const HUMORES = ["Distante", "Morno", "Bom", "Muito bom"] as const;
export type Dia = { dia: string; nota: number; fato: string };
export function entradaValida(x: unknown): { nota: number; fato: string } | null {
  const e = x as { nota?: unknown; fato?: unknown } | null;
  const fato = typeof e?.fato === "string" ? e.fato.trim() : "";
  return Number.isInteger(e?.nota) && (e!.nota as number) >= 0 && (e!.nota as number) < HUMORES.length && fato.length <= 200 ? { nota: e!.nota as number, fato } : null;
}
export const hoje = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
/** Compara a metade mais recente com a anterior. Só fala com pelo menos 6 dias anotados. */
export function leituraDiario(dias: Dia[]): string {
  if (dias.length < 6) { const f = 6 - dias.length; return `Anote mais ${f} ${f === 1 ? "dia" : "dias"} para ver a primeira tendência.`; }
  const d = [...dias].sort((a, b) => a.dia.localeCompare(b.dia)).slice(-14), m = Math.floor(d.length / 2);
  const media = (l: Dia[]) => l.reduce((s, x) => s + x.nota, 0) / l.length, dif = media(d.slice(-m)) - media(d.slice(0, m));
  return dif >= 0.5 ? "Os últimos dias foram melhores que os anteriores. Repare no que vocês fizeram de diferente." : dif <= -0.5 ? "Os últimos dias foram mais difíceis que os anteriores. Pode ser hora de conversar." : "Os dias estão parecidos. Nada melhorou nem piorou de forma clara.";
}

/* ---------- Intuição ou medo? ---------- */
export const CHECAGEM: { t: string; tipo: "fato" | "medo" }[] = [
  { t: "Eu vi ou ouvi algo concreto", tipo: "fato" }, { t: "Já senti isso em outra relação", tipo: "medo" },
  { t: "Consigo dizer o dia em que aconteceu", tipo: "fato" }, { t: "Piora quando durmo mal ou fico sozinha", tipo: "medo" },
  { t: "Aconteceu mais de uma vez", tipo: "fato" }, { t: "Continuo procurando sinais mesmo depois que ele explica", tipo: "medo" },
  { t: "Uma amiga também acharia estranho", tipo: "fato" }, { t: "Imagino a cena inteira sem ter visto nada", tipo: "medo" },
];
/** Respostas: 0 não, 1 mais ou menos, 2 sim. */
export function balanca(r: number[]) {
  const soma = (tipo: string) => CHECAGEM.reduce((s, c, i) => s + (c.tipo === tipo ? r[i] : 0), 0);
  const fato = soma("fato"), medo = soma("medo"), F = fato >= 5, M = medo >= 5;
  const [titulo, texto, passo] = F && M ? ["São os dois ao mesmo tempo", "Existe algo concreto, e o medo está aumentando o tamanho dele.", "Escreva só o que você viu, sem interpretar. É disso que a conversa precisa."]
    : F ? ["Tem fato aí", "Sua dúvida se apoia em coisas que você viu, e não só no que sentiu.", "Escolha o fato mais recente e pergunte sobre ele, com calma."]
    : M ? ["O medo está falando mais alto", "Hoje você tem mais sensação do que acontecimento. Isso não quer dizer que você esteja errada.", "Espere um dia antes de cobrar. Conte para alguém de confiança o que está sentindo."]
    : ["Ainda é só uma sensação", "Não há muito fato nem muito medo. Pode ser só um dia estranho.", "Observe por uma semana antes de concluir qualquer coisa."];
  return { fato, medo, max: 8, titulo, texto, passo };
}

/* ---------- Antes de mandar ---------- */
const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export type Conferencia = { tipo: "risco" | "segure" | "ajuste" | "ok"; titulo: string; avisos: string[]; bons: string[] };
export function conferir(msg: string, hora: number): Conferencia {
  const m = semAcento(msg), tem = (r: RegExp) => r.test(m);
  if (tem(/\b(me matar|quero morrer|tirar (a )?minha vida|acabar com (a )?minha vida|sumir do mundo|nao aguento mais viver|me machucar)\b/))
    return { tipo: "risco", titulo: "Antes da mensagem, você", avisos: [], bons: [] };
  const avisos: string[] = [], bons: string[] = [];
  const ofensa = tem(/\b(mentiros[oa]|idiota|ridicul[oa]|covarde|trouxa|safad[oa]|cachorro|otari[oa]|lixo|palhaco|babaca|imbecil|nojent[oa])\b/);
  const ameaca = tem(/\b(vai se arrepender|vou te matar|vou acabar com|voce vai ver|vc vai ver|vou contar pra todo mundo)\b/);
  if (ofensa) avisos.push("Tem uma ofensa. Ele vai responder à ofensa, e não ao que você sente.");
  if (ameaca) avisos.push("Soa como ameaça. Isso pode machucar vocês dois e voltar contra você.");
  if (tem(/\b(nunca|sempre|toda vez|todo dia)\b/)) avisos.push("“Nunca” e “sempre” fazem ele discutir a palavra. Troque por um dia específico.");
  if (tem(/\b(traindo|traiu|amante|quem e (ela|essa)|ta mentindo|esta mentindo|ta escondendo|esta escondendo)\b/)) avisos.push("Já vem com a acusação pronta. Comece pelo que você viu.");
  if (tem(/\b(ou voce|ou vc|se voce nao|se vc nao|ultima chance)\b/)) avisos.push("Parece um ultimato. Só mande se você estiver pronta para cumprir.");
  if ((msg.match(/\?/g) ?? []).length >= 3) avisos.push("São muitas perguntas juntas. Escolha uma.");
  if (msg.trim().length > 350) avisos.push("Está longa. Ele vai ler correndo. Corte pela metade ou fale pessoalmente.");
  if ((msg.match(/\p{Lu}{4,}/gu) ?? []).length >= 2) avisos.push("As letras maiúsculas parecem grito.");
  if (hora >= 23 || hora < 5) avisos.push("É tarde. O que parece urgente agora costuma mudar depois de dormir.");
  if (tem(/\b(me sinto|me senti|sinto|senti|fiquei|estou triste|to triste)\b/)) bons.push("Você disse o que sente.");
  if (tem(/\b(ontem|hoje|segunda|terca|quarta|quinta|sexta|sabado|domingo|as \d{1,2})\b/)) bons.push("Você citou um momento específico.");
  if (tem(/\b(quero|queria|podemos|pode ser|topa|vamos)\b/)) bons.push("Você fez um pedido.");
  if (ofensa || ameaca || avisos.length >= 4) return { tipo: "segure", titulo: "Não mande agora", avisos, bons };
  return avisos.length ? { tipo: "ajuste", titulo: "Quase. Ajuste antes", avisos, bons } : { tipo: "ok", titulo: "Pode mandar", avisos: bons.length < 2 ? ["Se quiser deixar mais clara, junte um fato, o que você sentiu e um pedido."] : [], bons };
}

/* ---------- Duas versões ---------- */
export const PONTOS = [{ id: "onde", t: "Onde ele estava", ex: "no trabalho" }, { id: "quem", t: "Com quem", ex: "com o irmão" }, { id: "hora", t: "Que horas voltou", ex: "22h" }, { id: "oque", t: "O que ele fez", ex: "jantou e veio embora" }] as const;
export type Versao = Record<(typeof PONTOS)[number]["id"], string>;
export type Comparacao = { id: string; t: string; a: string; b: string; res: "bate" | "difere" | "falta" };
const VAZIAS = new Set(["no", "na", "nos", "nas", "o", "a", "os", "as", "de", "do", "da", "com", "e", "em", "um", "uma", "la", "foi", "pra", "para"]);
export function comparar(a: Versao, b: Versao): Comparacao[] {
  const chave = (t: string) => semAcento(t).replace(/(\d+)\s*(h|hs|hrs|horas?)\b/g, "$1h").replace(/(\d+):00\b/g, "$1h").replace(/[^a-z0-9: ]/g, " ").split(/\s+/).filter((p) => p && !VAZIAS.has(p));
  return PONTOS.map(({ id, t }) => {
    const x = a[id].trim(), y = b[id].trim(), p = chave(x), q = chave(y);
    const dentro = (m: string[], n: string[]) => m.every((w) => n.includes(w));
    return { id, t, a: x, b: y, res: !x || !y ? "falta" as const : dentro(p, q) || dentro(q, p) ? "bate" as const : "difere" as const };
  }).filter((c) => c.a || c.b);
}
