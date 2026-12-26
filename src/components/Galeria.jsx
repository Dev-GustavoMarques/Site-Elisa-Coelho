// Galeria com filtro por tema. Cada obra tem seu próprio link de WhatsApp.
import { useState } from 'react';
import { obras } from '../dados/obras.js';
import Foto from './Foto.jsx';
import BotaoWhats from './BotaoWhats.jsx';

// Os filtros saem dos próprios dados: um tema novo cria um botão sozinho.
const temas = ['Todas', ...new Set(obras.map((o) => o.tema))];
const rotulos = { disponivel: 'Disponível', vendida: 'Vendida', consultar: 'Sob consulta' };

export default function Galeria() {
  const [tema, setTema] = useState('Todas');
  const visiveis = tema === 'Todas' ? obras : obras.filter((o) => o.tema === tema);

  return (
    <section id="galeria">
      <h2>Galeria</h2>
      <div className="filtros">
        {temas.map((t) => (
          <button key={t} aria-pressed={t === tema} onClick={() => setTema(t)}>
            {t}
          </button>
        ))}
      </div>
      <ul className="grade">
        {visiveis.map((o) => (
          <li key={o.id}>
            <Foto obra={o} />
            <h3>{o.titulo}</h3>
            {/* filter(Boolean) esconde medidas e preço que ainda estão vazios */}
            <p>{[o.medidas, o.preco, rotulos[o.situacao]].filter(Boolean).join(' · ')}</p>
            {/* obra vendida não oferece compra, e sim uma parecida */}
            <BotaoWhats
              mensagem={
                o.situacao === 'vendida'
                  ? `Olá, Elisa! Gostei da tela "${o.titulo}", já vendida. Você faz uma parecida?`
                  : `Olá, Elisa! Tenho interesse na tela "${o.titulo}".`
              }
            >
              {o.situacao === 'vendida' ? 'Quero uma parecida' : 'Tenho interesse'}
            </BotaoWhats>
          </li>
        ))}
      </ul>
    </section>
  );
}
