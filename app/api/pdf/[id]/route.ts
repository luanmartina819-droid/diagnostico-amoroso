import { relatorio } from "@/lib/motor";
import { gerarPdf, gerarPdfRelacao } from "@/lib/pdf";
import { relatorioRelacao } from "@/lib/relacao";
import { abrirAnalise } from "@/lib/servidor";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const a = await abrirAnalise((await params).id);
  if (!a) return new Response("Análise não encontrada", { status: 404 });
  const { teste, respostas, anotacoes, criado_em } = a.analise, data = new Date(criado_em);
  const pdf = teste === "relacao" ? await gerarPdfRelacao(relatorioRelacao(respostas, a.plano), anotacoes, data) : await gerarPdf(relatorio(respostas, a.plano), data);
  return new Response(new Uint8Array(pdf), { headers: {
    "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="diagnostico-amoroso.pdf"', "Cache-Control": "private, no-store",
  } });
}
