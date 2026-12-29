import { fecharSessao } from "@/lib/servidor";
export async function POST() { await fecharSessao(); return Response.json({ ok: true }); }
