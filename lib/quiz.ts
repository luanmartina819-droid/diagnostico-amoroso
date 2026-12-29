export type Bloco = "contato" | "redes" | "comportamento";
export type Opcao = { t: string; p?: number };
export type Pergunta = {
  id: string; bloco: Bloco | "contexto"; texto: string; opcoes: Opcao[];
  nome?: string;    // nome curto do sinal
  sinal?: string;   // leitura quando pontua 2 ou 3
  cautela?: string; // explicação alternativa
};
/** Índice da opção escolhida, por id de pergunta. */
export type Respostas = Record<string, number>;

export const BLOCOS: Record<Bloco, string> = {
  contato: "Contato", redes: "Redes sociais", comportamento: "Comportamento",
};

// Cada pergunta de 5 a 15 vale de 0 a 3 pontos. As 4 primeiras dão contexto.
export const PERGUNTAS: Pergunta[] = [
  { id: "tempo", bloco: "contexto", texto: "Há quanto tempo vocês terminaram?", opcoes: [
    { t: "Menos de 1 mês" }, { t: "De 1 a 6 meses" }, { t: "De 6 meses a 1 ano" }, { t: "Mais de 1 ano" }] },
  { id: "quem", bloco: "contexto", texto: "Quem terminou?", opcoes: [
    { t: "Ela" }, { t: "Eu" }, { t: "Foi decisão dos dois" }] },
  { id: "distancia", bloco: "contexto", texto: "Ela pediu distância ou te bloqueou?", opcoes: [
    { t: "Não" }, { t: "Pediu um tempo ou distância" }, { t: "Estou bloqueado" }, { t: "Já bloqueou, mas desbloqueou" }] },
  { id: "alguem", bloco: "contexto", texto: "Ela está com alguém hoje?", opcoes: [
    { t: "Não, que eu saiba" }, { t: "Sim" }, { t: "Não sei" }] },

  { id: "inicia", bloco: "contato", texto: "Quem costuma puxar conversa?", nome: "Ela puxa conversa",
    opcoes: [{ t: "Ninguém, não nos falamos", p: 0 }, { t: "Quase sempre eu", p: 1 }, { t: "Os dois", p: 2 }, { t: "Quase sempre ela", p: 3 }],
    sinal: "Puxar conversa dá trabalho e expõe quem começa. Quando ela faz isso sem um motivo prático, mostra que você ainda ocupa espaço no dia dela.",
    cautela: "Se as conversas são sobre contas, filhos, trabalho ou objetos, elas contam muito menos." },
  { id: "demora", bloco: "contato", texto: "Quando você manda mensagem, quanto ela demora?", nome: "Ela responde rápido",
    opcoes: [{ t: "Não responde ou não nos falamos", p: 0 }, { t: "Dias", p: 1 }, { t: "Algumas horas", p: 2 }, { t: "Quase na hora", p: 3 }],
    sinal: "Ela dá prioridade às suas mensagens. Quem quer se afastar costuma deixar o tempo de resposta crescer.",
    cautela: "Tem gente que responde todo mundo na hora. Compare com o jeito dela quando vocês se conheceram." },
  { id: "respostas", bloco: "contato", texto: "Como são as respostas dela?", nome: "Ela alimenta a conversa",
    opcoes: [{ t: "Não há respostas", p: 0 }, { t: "Secas, uma ou duas palavras", p: 0 }, { t: "Educadas e curtas", p: 1 }, { t: "Longas, com detalhes", p: 3 }],
    sinal: "Respostas longas mantêm a conversa viva de propósito. Ela conta coisas que você não perguntou.",
    cautela: "Resposta curta e simpática normalmente é só educação." },
  { id: "pergunta", bloco: "contato", texto: "Ela pergunta sobre a sua vida?", nome: "Ela quer saber de você",
    opcoes: [{ t: "Nunca", p: 0 }, { t: "Só o básico, tipo “tudo bem?”", p: 1 }, { t: "Às vezes, com interesse", p: 2 }, { t: "Sempre, e lembra dos detalhes", p: 3 }],
    sinal: "Curiosidade sobre a sua rotina é um dos sinais mais claros de vínculo, ainda mais quando ela lembra de detalhes.",
    cautela: "“Tudo bem?” é cumprimento, não interesse." },

  { id: "stories", bloco: "redes", texto: "Ela vê seus stories?", nome: "Ela acompanha seus stories",
    opcoes: [{ t: "Não ou não nos seguimos", p: 0 }, { t: "De vez em quando", p: 1 }, { t: "Quase todos", p: 2 }, { t: "Todos, e logo que eu posto", p: 3 }],
    sinal: "Ela acompanha o que você posta com constância. É um sinal de curiosidade.",
    cautela: "Stories passam sozinhos, um atrás do outro. Ver não é o mesmo que procurar." },
  { id: "curte", bloco: "redes", texto: "Ela curte, reage ou comenta?", nome: "Ela interage com você",
    opcoes: [{ t: "Nunca", p: 0 }, { t: "Raramente", p: 1 }, { t: "Às vezes", p: 2 }, { t: "Com frequência", p: 3 }],
    sinal: "Reagir é diferente de só ver: ela sabe que você vai receber a notificação e faz mesmo assim.",
    cautela: "Uma curtida solta não diz quase nada. O que vale é a repetição." },
  { id: "fotos", bloco: "redes", texto: "E as fotos de vocês dois?", nome: "Ela manteve as fotos",
    opcoes: [{ t: "Apagou ou não sei", p: 0 }, { t: "Nunca teve fotos nossas", p: 0 }, { t: "Apagou algumas", p: 1 }, { t: "Manteve todas", p: 3 }],
    sinal: "Manter as fotos mostra que ela não teve pressa de apagar essa história.",
    cautela: "Muita gente só não liga para isso ou esquece que as fotos estão lá." },

  { id: "lembra", bloco: "comportamento", texto: "Ela relembra momentos que vocês viveram?", nome: "Ela relembra vocês dois",
    opcoes: [{ t: "Nunca", p: 0 }, { t: "Só se eu puxar o assunto", p: 1 }, { t: "Às vezes, por conta própria", p: 2 }, { t: "Com frequência", p: 3 }],
    sinal: "Trazer lembranças boas por conta própria é o sinal que mais se parece com saudade de verdade.",
    cautela: "Sentir falta de uma época não é igual a querer voltar." },
  { id: "amigos", bloco: "comportamento", texto: "Ela pergunta de você para outras pessoas?", nome: "Ela pergunta por você",
    opcoes: [{ t: "Não ou não sei", p: 0 }, { t: "Já aconteceu uma vez", p: 2 }, { t: "Mais de uma vez", p: 3 }],
    sinal: "Perguntar a outras pessoas mostra interesse que ela talvez prefira não mostrar direto a você.",
    cautela: "Amigos às vezes exageram para agradar. Não peça que investiguem por você." },
  { id: "ciume", bloco: "comportamento", texto: "Ela mostra incômodo quando você está com outra pessoa?", nome: "Ela mostra incômodo",
    opcoes: [{ t: "Não ou não sei", p: 0 }, { t: "Mudou um pouco o jeito", p: 1 }, { t: "Fez algum comentário", p: 2 }, { t: "Ficou claramente incomodada", p: 3 }],
    sinal: "O incômodo indica que ainda existe sentimento envolvido.",
    cautela: "Ciúme também aparece por orgulho. E provocar ciúme de propósito costuma afastar." },
  { id: "encontro", bloco: "comportamento", texto: "Ela já falou em se encontrar com você?", nome: "Ela quer te ver",
    opcoes: [{ t: "Não", p: 0 }, { t: "Falou por alto", p: 1 }, { t: "Já sugeriu", p: 2 }, { t: "Já nos encontramos por iniciativa dela", p: 3 }],
    sinal: "Querer estar junto pessoalmente pesa mais do que qualquer curtida.",
    cautela: "Um encontro pode ser para encerrar bem a história. Pergunte em vez de supor." },
];
