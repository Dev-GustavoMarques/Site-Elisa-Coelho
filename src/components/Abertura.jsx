// Topo da página: nome da artista e a parede com até 5 telas em destaque.
import { obras } from '../dados/obras.js';
import Foto from './Foto.jsx';

export default function Abertura() {
  const parede = obras.filter((o) => o.destaque).slice(0, 5);
  return (
    <header className="abertura">
      <h1>Elisa Coelho</h1>
      <p>Telas originais e pinturas sob encomenda.</p>
      <a className="botao" href="#galeria">Ver as telas</a>
      <div className="parede">
        {parede.map((o) => (
          <Foto key={o.id} obra={o} />
        ))}
      </div>
    </header>
  );
}
