import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const img = (f) => JSON.stringify(`data:image/jpeg;base64,${readFileSync(`public/${f}.jpg`, "base64")}`);
const js = (await build({ entryPoints: ["preview/previa.tsx"], bundle: true, write: false, minify: true, jsx: "automatic", target: "es2020",
  define: { VIDEOS_PREVIA: JSON.stringify(Object.fromEntries(["online", "digita", "versoes", "virada"].flatMap((n) => [[n, `data:video/mp4;base64,${readFileSync(`public/videos/${n}.mp4`, "base64")}`], [`${n}.jpg`, `data:image/jpeg;base64,${readFileSync(`public/videos/${n}.jpg`, "base64")}`]]))), FOTO_EX: img("heroi"), FOTO_RELACAO: img("relacao"), "process.env.NODE_ENV": '"production"' } })).outputFiles[0].text.replaceAll("</script", "<\\/script");
writeFileSync("preview/index.html", `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Diagnóstico Amoroso</title>
<meta name="claude:search" content="Prévia clicável de um site em português com dois sistemas pagos sobre relacionamento. Em O que mudou nele?, a pessoa simula o pagamento, dá um palpite, passa por 16 cenas e vê um mapa no tempo com o ponto de virada, cartas para abrir, roteiro de conversa e dossiê. O outro é Sua ex ainda sente saudade?. Um é roxo-escuro e rosa, o outro roxo e rosa. Quiz, funil de vendas, landing page.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Barlow+Condensed:wght@800&family=Figtree:wght@400..800&display=swap">
<style>${readFileSync("app/estilo.css", "utf8")}</style></head><body><div id="app"></div><script>${js}</script></body></html>`);
console.log("preview/index.html pronto");
