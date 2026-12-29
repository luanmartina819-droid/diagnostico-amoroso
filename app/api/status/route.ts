import { cliente, compraDoNavegador } from "@/lib/servidor";

export async function GET() {
  const pronto = (await compraDoNavegador()) && (await cliente());
  return Response.json({ destino: pronto ? "/painel" : null }, { headers: { "Cache-Control": "no-store" } });
}
