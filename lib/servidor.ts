import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { NOME, type Plano } from "./config";
import type { Respostas } from "./quiz";
import type { Feita } from "./missoes";
import type { Nota } from "./relacao";
import { ehTeste, type Teste } from "./testes";

export type Analise = { id: string; email: string; teste: Teste; respostas: Respostas; anotacoes: Nota[]; missoes: Feita[]; criado_em: string };

export function env(nome: string) {
  const v = process.env[nome];
  if (!v) throw new Error(`Falta configurar a variável ${nome}`);
  return v;
}
/** Endereço do site. Na Vercel, usa o endereço de produção se SITE_URL não estiver preenchida. */
export const site = () => process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
const chaveBanco = () => process.env.SUPABASE_SERVICE_ROLE_KEY || env("SUPABASE_SECRET_KEY");
let conexao: SupabaseClient | undefined;
export const db = () => (conexao ??= createClient(env("SUPABASE_URL"), chaveBanco(), { auth: { persistSession: false } }));

/** Lança erro se o banco falhar, em vez de seguir com dados vazios. */
export async function ok<T>(q: PromiseLike<{ data: T; error: { message: string } | null }>): Promise<T> {
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data;
}

export const ehId = (x: unknown): x is string => typeof x === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
export const limpaEmail = (x: unknown) => {
  const e = typeof x === "string" ? x.trim().toLowerCase() : "";
  return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? e : null;
};
export const iguais = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/* ---------- Cookies ---------- */
const DIA = 86400;
const opcoes = { httpOnly: true, sameSite: "lax" as const, secure: process.env.NODE_ENV === "production", path: "/", maxAge: 30 * DIA };
// Sem SESSION_SECRET, a chave é derivada da chave do banco, que também é secreta.
const chaveSessao = () => process.env.SESSION_SECRET || createHash("sha256").update(`sessao:${chaveBanco()}`).digest("hex");
const assina = (t: string) => createHmac("sha256", chaveSessao()).update(t).digest("base64url");

export async function abrirSessao(email: string) {
  const corpo = Buffer.from(JSON.stringify({ email, exp: Date.now() + 30 * DIA * 1000 })).toString("base64url");
  (await cookies()).set("sessao", `${corpo}.${assina(corpo)}`, opcoes);
}
export async function fecharSessao() { const c = await cookies(); c.delete("sessao"); c.delete("analise"); c.delete("compra"); }
export async function sessao(): Promise<string | null> {
  const [corpo, sig] = ((await cookies()).get("sessao")?.value ?? "").split(".");
  if (!corpo || !sig || !iguais(sig, assina(corpo))) return null;
  const { email, exp } = JSON.parse(Buffer.from(corpo, "base64url").toString());
  return exp > Date.now() ? email : null;
}
export async function lembrarAnalise(id: string) { (await cookies()).set("analise", id, opcoes); }
export async function analiseDoNavegador() { const v = (await cookies()).get("analise")?.value; return ehId(v) ? v : null; }

/* ---------- Planos e acesso ---------- */
export async function acessoDe(email: string): Promise<{ plano: Plano | null; livres: number }> {
  const pedidos = await ok(db().from("da_pedidos").select("plano").eq("email", email).eq("status", "pago")) ?? [];
  if (!pedidos.length) return { plano: null, livres: 0 };
  if (pedidos.some((p) => p.plano === "premium")) return { plano: "premium", livres: Infinity };
  const { count, error } = await db().from("da_analises").select("id", { count: "exact", head: true }).eq("email", email);
  if (error) throw new Error(error.message);
  return { plano: "basico", livres: Math.max(0, pedidos.length - (count ?? 0)) };
}

/** Código criado antes do checkout. Volta no webhook e liga a compra a este navegador. */
export async function guardarCompra(codigo: string, teste: Teste) { (await cookies()).set("compra", `${codigo}.${teste}`, opcoes); }
export async function compraDoNavegador() {
  const [codigo, teste] = ((await cookies()).get("compra")?.value ?? "").split(".");
  return ehId(codigo) && ehTeste(teste) ? { codigo, teste } : null;
}

/** Quem pode usar o sistema: entrou pelo e-mail ou acabou de pagar neste navegador.
 *  A compra do navegador só permite criar análises; o histórico exige o link do e-mail. */
export async function cliente() {
  let email = await sessao();
  if (!email) {
    const c = await compraDoNavegador();
    if (c) email = (await ok(db().from("da_pedidos").select("email").eq("codigo", c.codigo).eq("status", "pago").limit(1).maybeSingle()))?.email ?? null;
  }
  if (!email) return null;
  const a = await acessoDe(email);
  return a.plano ? { email, ...a, plano: a.plano } : null;
}

/** Pode ver quem entrou com o e-mail da compra ou o navegador que fez a análise. */
export async function abrirAnalise(id: string): Promise<{ analise: Analise; plano: Plano } | null> {
  if (!ehId(id)) return null;
  const analise = await ok(db().from("da_analises").select("*").eq("id", id).maybeSingle()) as Analise | null;
  if (!analise) return null;
  if ((await sessao()) !== analise.email && (await analiseDoNavegador()) !== id) return null;
  const { plano } = await acessoDe(analise.email);
  return plano ? { analise, plano } : null;
}

/* ---------- Link de acesso ---------- */
const hash = (t: string) => createHash("sha256").update(t).digest("hex");
export async function enviarLink(email: string, validadeMin: number) {
  const token = randomBytes(32).toString("base64url");
  await ok(db().from("da_links_acesso").insert({ hash: hash(token), email, expira_em: new Date(Date.now() + validadeMin * 60000).toISOString() }));
  const link = `${site()}/acesso?t=${token}`;
  const validade = validadeMin >= 1440 ? `${Math.round(validadeMin / 1440)} dias` : `${validadeMin} minutos`;
  const assunto = "Seu link de acesso", remetente = env("EMAIL_REMETENTE");
  const texto = `Olá!\n\nAbra o ${NOME} neste link:\n${link}\n\nEle vale por ${validade} e só pode ser usado uma vez. Para receber outro, acesse ${site()}/entrar.\n\nSe você não pediu este e-mail, ignore.`;
  const m = remetente.match(/^(.*)<(.+)>$/), de = m ? { name: m[1].trim(), email: m[2].trim() } : { name: NOME, email: remetente };
  const [url, chave, corpo] = process.env.BREVO_API_KEY
    ? ["https://api.brevo.com/v3/smtp/email", { "api-key": process.env.BREVO_API_KEY }, { sender: de, to: [{ email }], subject: assunto, textContent: texto }] as const
    : ["https://api.resend.com/emails", { Authorization: `Bearer ${env("RESEND_API_KEY")}` }, { from: `${de.name} <${de.email}>`, to: [email], subject: assunto, text: texto }] as const;
  const res = await fetch(url, { method: "POST", signal: AbortSignal.timeout(5000), headers: { ...chave, "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
  if (!res.ok) throw new Error(`E-mail não enviado (${res.status})`);
}
export async function usarLink(token: string): Promise<string | null> {
  const agora = new Date().toISOString();
  const l = await ok(db().from("da_links_acesso").update({ usado_em: agora }).eq("hash", hash(token)).is("usado_em", null).gt("expira_em", agora).select("email").maybeSingle());
  return l?.email ?? null;
}
