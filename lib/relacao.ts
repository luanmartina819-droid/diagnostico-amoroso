import type { Plano } from "./config";
import type { Respostas } from "./quiz";

export type Area = "comunicacao" | "confianca" | "transparencia" | "conexao";
export const AREAS: Record<Area, string> = { comunicacao: "Comunicação", confianca: "Confiança", transparencia: "Transparência", conexao: "Conexão" };

// O mapa mede MUDANÇA. "Sempre foi assim" é o jeito dele, então não soma pontos.
export const ESCALA = [{ t: "Não acontece", p: 0 }, { t: "Acontece, mas sempre foi assim", p: 0 }, { t: "Às vezes, e isso é novo", p: 2 }, { t: "Quase sempre, e isso é novo", p: 3 }];
const JEITO = 1;

export type Cena =
  | { tipo: "chat"; linhas: ["eu" | "ele" | "nota", string][] }
  | { tipo: "agenda"; itens: [string, string][] }
  | { tipo: "tela"; hora: string; texto: string; nota: string };
type Item = { id: string; cena: Cena; bloco: Area; texto: string; nome: string; sinal: string; outra: string; perguntar: string };
export const ITENS: Item[] = [
  { id: "conversa", cena: { tipo: "chat", linhas: [["eu", "E aí, como foi seu dia?"], ["ele", "normal"]] }, bloco: "comunicacao", texto: "Ele conversa menos com você?", nome: "Vocês conversam menos",
    sinal: "A conversa do dia a dia costuma ser a primeira a diminuir quando algo ocupa a cabeça de alguém.",
    outra: "Cansaço e preocupação deixam muita gente calada, mesmo quando está tudo bem na relação.",
    perguntar: "Sinto falta das nossas conversas. Tem alguma coisa ocupando a sua cabeça?" },
  { id: "resposta", cena: { tipo: "chat", linhas: [["eu", "Chegou bem?"], ["eu", "Oi?"], ["nota", "Visto às 15:12. Resposta às 21:40"]] }, bloco: "comunicacao", texto: "Ele demora mais para responder ou responde seco?", nome: "As mensagens esfriaram",
    sinal: "O ritmo das mensagens mudou em relação ao que era normal entre vocês.",
    outra: "Rotina nova, trabalho puxado ou simples falta de paciência com o celular também fazem isso.",
    perguntar: "Percebi que a gente se fala menos por mensagem. Seu dia está mais corrido?" },
  { id: "assunto", cena: { tipo: "chat", linhas: [["eu", "Você estava com quem no almoço?"], ["ele", "O que tem pra jantar?"]] }, bloco: "comunicacao", texto: "Ele foge quando você pergunta sobre o dia dele?", nome: "Ele evita falar do próprio dia",
    sinal: "Evitar perguntas simples pode mostrar que há algo que ele ainda não quer dividir.",
    outra: "Pode ser vergonha de um problema no trabalho ou com dinheiro, que ele não sabe como contar.",
    perguntar: "Você anda falando pouco do seu dia. Quer me contar como as coisas estão?" },
  { id: "recado", cena: { tipo: "chat", linhas: [["ele", "Paga a luz hoje"], ["ele", "Compra pão"], ["eu", "Tá... e você, tudo bem?"]] }, bloco: "comunicacao", texto: "Ele só fala com você sobre contas e recados?", nome: "A conversa virou recado",
    sinal: "Quando só sobra o necessário, o casal funciona, mas para de se conhecer.",
    outra: "Rotina puxada faz isso com muito casal, sem nenhum segredo por trás.",
    perguntar: "A gente só tem falado de conta e de casa. Vamos conversar de outra coisa hoje?" },

  { id: "historias", cena: { tipo: "agenda", itens: [["Segunda", "“Fiquei no trabalho até tarde”"], ["Quinta", "“Segunda? Fui na casa do meu irmão”"]] }, bloco: "confianca", texto: "As histórias que ele conta mudam ou não batem?", nome: "As histórias não batem",
    sinal: "Versões diferentes do mesmo fato merecem uma pergunta direta, com calma.",
    outra: "Memória falha, ainda mais com pressa. Uma diferença isolada não prova nada.",
    perguntar: "Fiquei confusa com uma coisa que você me contou. Pode me explicar de novo como foi?" },
  { id: "combinado", cena: { tipo: "agenda", itens: [["Sábado, 19h", "Jantar de vocês dois"], ["Sábado, 18h40", "“Não vai dar, depois a gente marca”"]] }, bloco: "confianca", texto: "Ele deixa de cumprir o que combinou com você?", nome: "Os combinados estão falhando",
    sinal: "Quando os combinados falham em sequência, a confiança se desgasta, seja qual for o motivo.",
    outra: "Pode ser excesso de compromissos ou dificuldade de dizer não para os outros.",
    perguntar: "Os nossos planos têm ficado para depois. O que está atrapalhando?" },
  { id: "irrita", cena: { tipo: "chat", linhas: [["eu", "Vai demorar?"], ["ele", "De novo isso?"]] }, bloco: "confianca", texto: "Ele se irrita com perguntas simples?", nome: "Perguntas simples geram irritação",
    sinal: "Uma reação maior do que a pergunta pode mostrar que aquele assunto incomoda.",
    outra: "Quem está sob pressão reage mal a qualquer coisa. Veja se é só com você ou com todo mundo.",
    perguntar: "Não quero brigar nem te cobrar. O que nas minhas perguntas te incomoda?" },
  { id: "esquece", cena: { tipo: "agenda", itens: [["Ontem", "Seu dia importante"], ["Hoje", "“Era ontem?”"]] }, bloco: "confianca", texto: "Ele esquece coisas que são importantes para você?", nome: "Ele esquece o que importa para você",
    sinal: "Esquecer o que ele antes lembrava pode mostrar que a atenção está em outro lugar.",
    outra: "Cabeça cheia e noites ruins atrapalham a memória de qualquer um.",
    perguntar: "Aquele dia era importante para mim. O que aconteceu para você esquecer?" },

  { id: "celular", cena: { tipo: "tela", hora: "23:47", texto: "Nova mensagem", nota: "O celular vira para baixo" }, bloco: "transparencia", texto: "Ele esconde a tela ou sai de perto para usar o celular?", nome: "Ele protege mais o celular",
    sinal: "A novidade aqui é o cuidado extra com o que você pode ver.",
    outra: "Pode ser assunto de trabalho, uma dívida, um desabafo com amigos ou até uma surpresa.",
    perguntar: "Notei que você tem se afastado para usar o celular. Tem algo que você queira me contar?" },
  { id: "some", cena: { tipo: "tela", hora: "20:15", texto: "3 chamadas para ele", nota: "Sem resposta até 22:30" }, bloco: "transparencia", texto: "Ele some por um tempo e não explica?", nome: "Há ausências sem explicação",
    sinal: "Ausências novas e sem explicação deixam um espaço que a sua cabeça tenta preencher.",
    outra: "Às vezes a pessoa precisa de um tempo só para ela e não sabe pedir.",
    perguntar: "Quando você some, eu fico preocupada. Podemos combinar de avisar um ao outro?" },
  { id: "novidades", cena: { tipo: "chat", linhas: [["eu", "Quem é o pessoal da foto?"], ["ele", "Ninguém, gente do trabalho"]] }, bloco: "transparencia", texto: "Ele evita falar de pessoas ou lugares novos na rotina dele?", nome: "Partes da rotina ficam de fora",
    sinal: "Existe uma parte nova da vida dele que não chega até você.",
    outra: "Ele pode achar que não é importante ou querer evitar uma discussão.",
    perguntar: "Sua rotina mudou, né? Me conta quem são as pessoas novas do seu dia a dia." },
  { id: "dinheiro", cena: { tipo: "tela", hora: "R$ ?", texto: "Compra aprovada", nota: "Ele diz que não foi nada" }, bloco: "transparencia", texto: "Ele evita falar dos gastos dele?", nome: "O dinheiro virou assunto evitado",
    sinal: "Uma despesa que não pode ser comentada vira um espaço vazio na conversa.",
    outra: "Dívida, vergonha de um gasto ou até um presente para você explicam esse silêncio.",
    perguntar: "Podemos olhar as contas juntos? Se tiver algum aperto, prefiro saber." },

  { id: "carinho", cena: { tipo: "chat", linhas: [["eu", "Te amo, boa noite"], ["ele", "blz"]] }, bloco: "conexao", texto: "Ele está menos carinhoso?", nome: "O carinho diminuiu",
    sinal: "A distância física ou no jeito de tratar costuma ser o que mais dói e o que menos se fala.",
    outra: "Estresse, sono ruim, tristeza e problemas de saúde diminuem a vontade de carinho.",
    perguntar: "Sinto falta do seu carinho. Como você tem se sentido com a gente?" },
  { id: "sozinho", cena: { tipo: "agenda", itens: [["Sexta", "Ele sai com os amigos"], ["Sábado", "Ele quer ficar sozinho"], ["Domingo", "“Tô cansado”"]] }, bloco: "conexao", texto: "Ele prefere ficar sozinho ou sair sem você?", nome: "Vocês passam menos tempo juntos",
    sinal: "O tempo a dois perdeu espaço na rotina dele.",
    outra: "Ter um tempo próprio é saudável. O que pesa é quando ele substitui o tempo de vocês.",
    perguntar: "Queria um tempo só nosso essa semana. Que dia fica bom para você?" },
  { id: "planos", cena: { tipo: "chat", linhas: [["eu", "Vamos viajar nas férias?"], ["ele", "Vamos ver..."]] }, bloco: "conexao", texto: "Ele parou de fazer planos com você?", nome: "Os planos sumiram",
    sinal: "Deixar de falar do futuro pode mostrar dúvida sobre a relação ou sobre a própria vida.",
    outra: "Quem está inseguro com dinheiro ou trabalho costuma evitar qualquer plano.",
    perguntar: "A gente não tem falado do futuro. Como você imagina nós dois daqui a um ano?" },
  { id: "repara", cena: { tipo: "chat", linhas: [["eu", "Mudei o cabelo, gostou?"], ["ele", "Ah, nem vi"]] }, bloco: "conexao", texto: "Ele parou de reparar em você?", nome: "Ele não repara mais em você",
    sinal: "Reparar é uma forma de carinho. Quando some, a gente se sente invisível.",
    outra: "Muita gente se acostuma e deixa de falar, mesmo achando bonito.",
    perguntar: "Sinto falta de você reparar em mim. Você percebeu que isso mudou?" },
];

// Do mais antigo para o mais recente. O último ("não lembro") fica fora do mapa.
export const EPOCAS = [
  { t: "Há mais de 6 meses", curto: "6+ meses", frase: "há mais de 6 meses" }, { t: "De 3 a 6 meses atrás", curto: "3 a 6", frase: "entre 3 e 6 meses atrás" },
  { t: "De 1 a 3 meses atrás", curto: "1 a 3", frase: "entre 1 e 3 meses atrás" }, { t: "No último mês", curto: "Este mês", frase: "no último mês" },
  { t: "Nesta semana", curto: "Semana", frase: "nesta semana" }, { t: "Não lembro", curto: "", frase: "" },
];
const SEM_DATA = 5;
export const REACAO = { texto: "Quando você tenta conversar sobre isso, o que acontece?", opcoes: ["Ele conversa comigo", "Ele foge do assunto", "Ele se irrita, mas não me assusta", "Ainda não tentei", "Tenho medo da reação dele"] };
/** Quem escolhe esta opção vai direto para a orientação de segurança. Nada é enviado nem salvo. */
export const MEDO = 4;
/** Palpite antes de começar. No fim, o mapa confirma ou derruba. Os 4 primeiros seguem a ordem de AREAS. */
export const PALPITE = { texto: "Antes de começar, um palpite: o que mudou primeiro?", opcoes: ["O jeito de conversar", "A confiança no que ele diz", "O segredo com celular e rotina", "O carinho e o tempo juntos", "Não faço ideia"] };
export const FASE = { texto: "Ele está passando por uma fase difícil?", opcoes: ["Sim, no trabalho ou com dinheiro", "Sim, com família, saúde ou luto", "Não que eu saiba", "Não sei, ele não fala"] };

/** Respostas: reacao, fase, palpite, uma nota por cena e, para cada novidade, "<cena>_quando". */
export function relacaoValida(x: unknown): x is Respostas {
  if (!x || typeof x !== "object") return false;
  const r = x as Record<string, unknown>, entre = (v: unknown, n: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) < n;
  const novas = ITENS.filter((i) => (r[i.id] as number) >= 2);
  return entre(r.reacao, MEDO) && entre(r.fase, FASE.opcoes.length) && entre(r.palpite, PALPITE.opcoes.length) && ITENS.every((i) => entre(r[i.id], ESCALA.length))
    && novas.every((i) => entre(r[`${i.id}_quando`], EPOCAS.length)) && Object.keys(r).length === 3 + ITENS.length + novas.length;
}

export type Texto = { nome: string; texto: string };
export type Marca = { id: string; nome: string; area: string; epoca: number; n: number };
export type Revelacao = { titulo: string; frase: string; marcas: Marca[]; virada: number | null; primeiro: string | null; palpite: string | null; pontos: number; max: number };
export type RelatorioRelacao = Revelacao & {
  areas: { nome: string; pontos: number; max: number }[];
  resumo: string[]; mudou: (Texto & { outra: string; quando: string })[]; jeito: string[]; bem: string[];
  conversa: { passos: Texto[]; perguntas: string[] } | null; plano: Texto[] | null;
};
export const AVISO_RELACAO = "Este mapa mostra o que mudou pela sua percepção. Ele não detecta traição nem prova o que outra pessoa fez.";

/** Mudanças com data, em ordem do que veio primeiro. Serve também para o mapa ao vivo. */
export const marcasDe = (r: Respostas): Marca[] => ITENS
  .filter((i) => r[i.id] >= 2 && (r[`${i.id}_quando`] ?? SEM_DATA) < SEM_DATA)
  .map((i) => ({ id: i.id, nome: i.nome, area: AREAS[i.bloco], epoca: r[`${i.id}_quando`], n: 0 }))
  .sort((a, b) => a.epoca - b.epoca).map((m, i) => ({ ...m, n: i + 1 }));

const minusculo = (t: string) => t[0].toLowerCase() + t.slice(1);

export function revelacao(r: Respostas): Revelacao {
  const marcas = marcasDe(r), novas = ITENS.filter((i) => r[i.id] >= 2).length;
  const pontos = ITENS.reduce((s, i) => s + ESCALA[r[i.id]].p, 0), max = ITENS.length * 3;
  const porEpoca = EPOCAS.map((_, e) => marcas.filter((m) => m.epoca === e).length);
  const maior = Math.max(...porEpoca), virada = maior >= 2 ? porEpoca.indexOf(maior) : null;
  const base = { marcas, virada, primeiro: null as string | null, palpite: null as string | null, pontos, max };
  if (!novas) return { ...base, titulo: "Nada parece novo", frase: "Você não marcou nenhuma mudança recente. O que incomoda você talvez já fizesse parte da relação." };
  if (!marcas.length) return { ...base, titulo: `${novas === 1 ? "1 mudança" : `${novas} mudanças`}, sem data`, frase: "Você não lembra quando começou. Tente achar o último momento em que estava tudo normal." };
  const primeiras = marcas.filter((m) => m.epoca === marcas[0].epoca);
  const inicio = primeiras.length === 1 ? `A primeira coisa que você notou: ${minusculo(primeiras[0].nome)}, ${EPOCAS[marcas[0].epoca].frase}.`
    : `As primeiras apareceram juntas, ${EPOCAS[marcas[0].epoca].frase}.`;
  const areas = [...new Set(primeiras.map((m) => m.area))], nomes = Object.values(AREAS);
  const comecou = `${areas.length === 1 ? "A área que mudou primeiro foi" : "As áreas que mudaram primeiro foram"} ${areas.join(" e ").toLowerCase()}`;
  const palpite = r.palpite > 3 ? `Você não tinha um palpite. ${comecou}.`
    : areas.includes(nomes[r.palpite]) ? `Você acertou. ${comecou}, como você desconfiava.`
    : `Não foi o que você pensava. Você apostou em ${nomes[r.palpite].toLowerCase()}. ${comecou}.`;
  Object.assign(base, { primeiro: inicio, palpite });
  if (virada === null) return { ...base, titulo: marcas.length === 1 ? "Uma mudança se destaca" : "As mudanças vieram uma de cada vez", frase: "Não houve um dia só. Foi se acumulando." };
  return { ...base, titulo: maior === novas ? `${novas === 2 ? "As 2" : `Todas as ${novas}`} mudanças começaram na mesma época` : `${maior} das ${novas} mudanças começaram na mesma época`,
    frase: `O ponto de virada foi ${EPOCAS[virada].frase}.` };
}

export function relatorioRelacao(r: Respostas, plano: Plano): RelatorioRelacao {
  const base = revelacao(r);
  const areas = (Object.keys(AREAS) as Area[]).map((k) => {
    const l = ITENS.filter((i) => i.bloco === k);
    return { nome: AREAS[k], pontos: l.reduce((s, i) => s + ESCALA[r[i.id]].p, 0), max: l.length * 3 };
  });
  const quando = (id: string) => r[`${id}_quando`] ?? SEM_DATA;
  const novas = ITENS.filter((i) => r[i.id] >= 2).sort((a, b) => quando(a.id) - quando(b.id));
  const fortes = [...novas].sort((a, b) => r[b.id] - r[a.id]);
  const jeito = ITENS.filter((i) => r[i.id] === JEITO).map((i) => i.nome);
  const resumo: string[] = [];
  if (base.virada !== null) resumo.push("Quando várias coisas mudam na mesma época, costuma existir um acontecimento em comum. Pode ser trabalho, dinheiro, saúde, uma briga que ficou no ar ou alguém novo na rotina. O mapa mostra quando procurar, não qual foi o motivo.");
  else if (base.marcas.length > 1) resumo.push("Mudanças espalhadas costumam ser desgaste ou acúmulo de coisas não ditas, mais do que um acontecimento só.");
  if (novas.length) resumo.push([
    "Ele passa por uma fase difícil no trabalho ou com dinheiro. Compare a data em que isso começou com o seu mapa. Se bater, pode explicar boa parte.",
    "Ele enfrenta algo com família, saúde ou luto. Muita gente se fecha nesses momentos, e não por falta de amor.",
    "Você não conhece nenhum motivo externo. Isso não quer dizer que não exista, então pergunte antes de supor.",
    "Você não sabe se há um problema porque ele não fala. Essa é a primeira coisa a esclarecer.",
  ][r.fase]);
  if (jeito.length >= 4) resumo.push("Várias coisas que incomodam você sempre foram assim. Nesse caso, a pergunta não é o que mudou nele, e sim o que você quer para você.");

  const premium = plano === "premium";
  const abertura = [
    "Ele costuma conversar, então vá direto: “Percebi umas mudanças e queria entender. Podemos falar?”",
    "Ele costuma fugir do assunto. Combine antes: “Queria meia hora com você hoje, sem celular. Pode ser depois do jantar?”",
    "Ele se irrita fácil. Comece por você: “Não estou te acusando. Estou me sentindo distante e queria entender.” Se o tom subir, pare e retome outro dia.",
    "Vai ser a primeira conversa sobre isso. Comece leve: “Tenho sentido a gente diferente. Você também sente?”",
  ][r.reacao];
  const daEpoca = base.virada === null ? [] : [`Senti que alguma coisa mudou na nossa relação ${EPOCAS[base.virada].frase}. Aconteceu algo com você nessa época?`];
  return {
    ...base, areas, resumo, jeito,
    mudou: novas.map((i) => ({ nome: i.nome, texto: i.sinal, outra: i.outra, quando: EPOCAS[quando(i.id)].t })),
    bem: areas.filter((a) => a.pontos === 0).map((a) => a.nome),
    conversa: premium ? { perguntas: (novas.length ? [...daEpoca, ...fortes.map((i) => i.perguntar)].slice(0, 4) : ["Como você tem se sentido com a gente?", "Tem algo que eu possa fazer diferente?"]), passos: [
      { nome: "Escolha a hora", texto: "Um momento calmo, a sós e sem pressa. Evite logo depois de uma briga ou por mensagem." },
      { nome: "Abra a conversa", texto: abertura },
      { nome: "Fale de um fato", texto: "Cite uma situação que você viu, com dia e lugar. “Na terça você saiu sem avisar” funciona melhor do que “você nunca me avisa”." },
      { nome: "Pergunte e espere", texto: "Faça uma pergunta por vez e aguente o silêncio. É nele que a resposta costuma aparecer." },
      { nome: "Feche com um combinado", texto: "Peça uma coisa concreta e marque quando vão voltar ao assunto." },
    ] } : null,
    plano: premium ? [
      { nome: "Separe fato de medo", texto: "No dossiê, anote o que você viu e, separado, o que você imaginou." },
      { nome: "Lembre do antes", texto: "Olhe o mapa e escreva o que acontecia na vida de vocês naquela época." },
      { nome: "Cuide de você", texto: "Durma, coma e veja alguém de quem você gosta. Ansiedade faz tudo parecer sinal." },
      { nome: "Escolha duas perguntas", texto: "Só duas, das que estão no roteiro. Muitas perguntas juntas parecem interrogatório." },
      { nome: "Converse", texto: "Use o roteiro. Não mexa no celular dele: além de quebrar a confiança, você troca uma resposta por mais dúvida." },
      { nome: "Observe a atitude", texto: "Mais do que as palavras, veja se ele se interessa pelo que você sente." },
      { nome: "Decida por você", texto: "Releia o dossiê. A pergunta final é se esta relação, do jeito que está, faz bem para você." },
    ] : null,
  };
}

/* ---------- Dossiê ---------- */
export const TIPOS_NOTA = { sei: "O que eu sei", percebo: "O que eu percebo", esclarecer: "O que falta esclarecer" } as const;
export type Nota = { tipo: keyof typeof TIPOS_NOTA; texto: string };
export function notasValidas(x: unknown): Nota[] | null {
  if (!Array.isArray(x) || x.length > 60) return null;
  const n = x.map((i) => ({ tipo: i?.tipo, texto: typeof i?.texto === "string" ? i.texto.trim() : "" }));
  return n.every((i) => typeof i.tipo === "string" && Object.hasOwn(TIPOS_NOTA, i.tipo) && i.texto && i.texto.length <= 300) ? n : null;
}

/* ---------- Iscas: cada frase tem sua própria página de entrada em /g/... ---------- */
export const GANCHOS = [
  { slug: "o-que-mudou", titulo: "O que mudou nele?", texto: "Você percebeu uma mudança, mas não consegue entender o motivo?" },
  { slug: "mensagens", titulo: "As mensagens que você não entende", texto: "Algumas atitudes deixam dúvidas. Descubra como interpretá-las." },
  { slug: "mudou", titulo: "Seu relacionamento mudou?", texto: "Faça uma análise dos sinais que estão chamando sua atenção." },
  { slug: "scanner", titulo: "Scanner de relacionamento", texto: "Uma análise interativa sobre comunicação, confiança e transparência." },
  { slug: "comportamento", titulo: "O comportamento dele mudou?", texto: "Passe por 16 cenas e entenda melhor o cenário." },
  { slug: "radar", titulo: "Radar da confiança", texto: "Entenda os pontos fortes e os pontos de atenção da sua relação." },
  { slug: "dossie", titulo: "Dossiê do relacionamento", texto: "Organize os acontecimentos que estão deixando você com dúvidas." },
  { slug: "verdade", titulo: "Análise da verdade", texto: "O que você sabe, o que percebe e o que ainda precisa esclarecer?" },
  { slug: "transparencia", titulo: "Existe transparência?", texto: "Descubra quais aspectos da relação merecem mais atenção." },
  { slug: "relatorio", titulo: "Seu relatório secreto", texto: "Uma experiência personalizada para entender sua situação." },
  { slug: "apagou", titulo: "Ele apagou a conversa. Por quê?", texto: "Pode não ser nada. Mas você não parou de pensar nisso." },
  { slug: "online", titulo: "Online às 01:12. Com quem?", texto: "Ele disse que ia dormir. Você viu o horário e ficou quieta." },
  { slug: "celular", titulo: "Por que o celular virou para baixo?", texto: "Antes ele ficava em cima da mesa. Desde quando mudou?" },
  { slug: "historia", titulo: "A história mudou. Você percebeu.", texto: "Na segunda foi uma coisa. Na quinta, outra." },
  { slug: "intuicao", titulo: "É intuição ou medo?", texto: "Você sente que tem algo errado, mas não sabe se pode confiar no que sente." },
  { slug: "versoes", titulo: "Duas versões da mesma noite", texto: "Ele contou de novo, e a história veio diferente." },
  { slug: "nervoso", titulo: "Por que ele ficou nervoso?", texto: "Era só uma pergunta. A reação dele é que não saiu da sua cabeça." },
] as const;
