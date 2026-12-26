// Seção para quem quer uma pintura personalizada.
import BotaoWhats from './BotaoWhats.jsx';

export default function Encomendas() {
  return (
    <section id="encomendas">
      <h2>Encomendas</h2>
      <p>Tem uma foto, um lugar ou um bichinho que gostaria de ver pintado? Conte sua ideia.</p>
      <BotaoWhats mensagem="Olá, Elisa! Gostaria de encomendar uma pintura.">
        Pedir orçamento
      </BotaoWhats>
    </section>
  );
}
