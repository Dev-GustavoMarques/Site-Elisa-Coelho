// Contato: o pôr do sol toma a faixa inteira.
import { arquivo, linkWhatsApp, INSTAGRAM, WHATSAPP_EXIBIDO } from '../dados/config.js';

export default function Contato() {
  return (
    <section className="contato" id="contato">
      <div className="faixa dupla">
        <div className="revelar">
          <h2>Gostou de uma tela? Fale com a Elisa</h2>
          <p>Pergunte sobre medidas, valores e entrega, ou conte a ideia da sua encomenda.</p>
          <a className="botao escuro" href={linkWhatsApp('Olá, Elisa! Vi seu site e gostaria de saber mais sobre as suas telas.')}>Conversar no WhatsApp</a>
          <p className="dados">
            WhatsApp {WHATSAPP_EXIBIDO}<br />
            Instagram <a href={`https://www.instagram.com/${INSTAGRAM}/`}>@{INSTAGRAM}</a>
          </p>
        </div>
        <img className="revelar" src={arquivo('fotos/elisa-atelie.jpg')} width="864" height="743" alt="Elisa Coelho sorrindo, com pincel e paleta, diante de uma tela no cavalete" loading="lazy" />
      </div>
    </section>
  );
}
