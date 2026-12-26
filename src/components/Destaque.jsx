// Obra em destaque: a história vem da legenda da própria artista.
import { arquivo } from '../dados/config.js';

export default function Destaque({ abrir }) {
  return (
    <section className="memoria">
      <div className="faixa dupla">
        <button className="quadro revelar" onClick={() => abrir('fazenda')} aria-label="Ampliar a tela Fazenda Divinópolis">
          <img src={arquivo('obras/fazenda.jpg')} width="843" height="838" alt="Tela: a Fazenda Divinópolis com casa de telhado vermelho, carro de boi, pavão, palmeiras e um menino de chapéu" />
        </button>
        <div className="revelar">
          <h2>A fazenda do avô, inteira em uma tela</h2>
          <blockquote>“Um resumo da criação de meu avô, a Fazenda Divinópolis.”</blockquote>
          <p>A casa de telhado vermelho, o carro de boi, o pavão, a bicicleta encostada, o menino de chapéu. Cada canto do quadro guarda uma cena.</p>
          <p>A fazenda também aparece em outra tela, <button className="ligacao" onClick={() => abrir('goiabas')}>As goiabas da Fazenda Divinópolis</button>.</p>
        </div>
      </div>
    </section>
  );
}
