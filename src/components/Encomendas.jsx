// Encomendas: foto do cliente ao lado da tela pronta.
import { arquivo, linkWhatsApp } from '../dados/config.js';

const pares = [
  { id: 'gato', foto: 'Foto de um gato cinza de coleira rosa', pintura: 'Pintura do mesmo gato sobre fundo dourado' },
  { id: 'cachorro', foto: 'Foto de um cachorro branco e peludo', pintura: 'Pintura do mesmo cachorro sobre fundo azul' },
];

const passos = [
  ['Envie a foto', 'Mande pelo WhatsApp a imagem que você quer ver pintada.'],
  ['Combine os detalhes', 'Tamanho, prazo e valor são acertados direto com a Elisa.'],
  ['Receba a tela', 'A entrega é combinada na conversa, conforme a sua cidade.'],
];

export default function Encomendas() {
  return (
    <section className="faixa" id="encomendas">
      <h2 className="revelar">Da sua foto para a tela</h2>
      <p className="intro">Eternize a imagem de quem você ama. Estes retratos foram pintados por encomenda, a partir de fotos.</p>
      <div className="pares">
        {pares.map((p) => (
          <figure key={p.id} className="revelar">
            <div>
              <img src={arquivo(`fotos/${p.id}-foto.jpg`)} alt={p.foto} loading="lazy" />
              <img src={arquivo(`fotos/${p.id}-pintura.jpg`)} alt={p.pintura} loading="lazy" />
            </div>
            <figcaption><span>Foto</span><span>Pintura</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="passos">
        {passos.map(([titulo, texto]) => (
          <div key={titulo} className="revelar"><h3>{titulo}</h3><p>{texto}</p></div>
        ))}
      </div>
      <a className="botao cheio" href={linkWhatsApp('Olá, Elisa! Quero encomendar uma pintura a partir de uma foto.')}>Enviar minha foto pelo WhatsApp</a>
    </section>
  );
}
