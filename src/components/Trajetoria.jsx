// Trajetória: só fatos que aparecem no Instagram da artista.
import { arquivo } from '../dados/config.js';

const mostras = [
  ['Artes que Navegam', 'Coletiva Liberty 2026, Fundação Brasilea, Basel, Suíça', '11 a 20 de setembro de 2026'],
  ['Artes que Florescem', 'Coletiva Liberty, Barra da Tijuca, Rio de Janeiro', 'Maio de 2025'],
  ['Andanças', 'Segunda individual, inspirada em viagens pela Europa', 'Individual'],
  ['Vida e Mar', 'Primeira individual, Espaço de Arte Márcia Sandes, Ministério Público do Maranhão', 'Individual'],
];

export default function Trajetoria() {
  return (
    <section className="faixa" id="trajetoria">
      <div className="dupla larga">
        <img className="retrato revelar" src={arquivo('fotos/elisa-caravela.jpg')} width="1082" height="723" alt="Elisa Coelho ao lado da tela da caravela, em um cavalete" loading="lazy" />
        <div className="revelar">
          <h2>Do litoral maranhense à Suíça</h2>
          <p>Parte das telas da primeira exposição de Elisa nasceu da convivência com moradores das colônias de pescadores de Atins e Mandacaru, em Barreirinhas. Nelas, a artista usou também conchas e areia.</p>
          <p>Em setembro de 2026, sua pintura chegou a Basel, na Suíça, na primeira exposição coletiva de que participou na Europa.</p>
        </div>
      </div>
      <ul className="mostras">
        {mostras.map(([nome, detalhe, quando]) => (
          <li key={nome} className="revelar"><h3>{nome}</h3><p>{detalhe}</p><span>{quando}</span></li>
        ))}
      </ul>
    </section>
  );
}
