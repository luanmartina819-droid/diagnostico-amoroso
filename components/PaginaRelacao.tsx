import { SairRapido } from "./Dossie";
import { Rodape, Topo } from "./Pecas";
import { InicioRelacao } from "./Relacao";
export function PaginaRelacao({ titulo, texto }: { titulo: string; texto: string }) {
  return <div className="rel"><Topo inicio="/"><SairRapido /></Topo>
    <InicioRelacao foto="/relacao.jpg" titulo={titulo} texto={texto}
      comprar={(p, conteudo, classe) => <a className={classe} rel="nofollow" href={`/comprar?teste=relacao&plano=${p}`}>{conteudo}</a>} /><Rodape /></div>;
}
