// Galeria com filtro por tema. Tocar numa tela abre o visor.
import { useState } from 'react';
import { obras } from '../dados/obras.js';
import { arquivo } from '../dados/config.js';

// Os filtros saem dos próprios dados: um tema novo cria um botão sozinho.
const temas = ['Todas', ...new Set(obras.map((o) => o.tema))];

export default function Galeria({ abrir }) {
  const [tema, setTema] = useState('Todas');
  const visiveis = tema === 'Todas' ? obras : obras.filter((o) => o.tema === tema);

  return (
    <section className="faixa" id="telas">
      <h2>Telas</h2>
      <p className="intro">Toque em uma tela para ver de perto e perguntar sobre ela.</p>
      <div className="filtros" role="group" aria-label="Filtrar telas por tema">
        {temas.map((t) => (
          <button key={t} aria-pressed={t === tema} onClick={() => setTema(t)}>{t}</button>
        ))}
      </div>
      {/* avisa o leitor de tela, já que a mudança é só visual */}
      <p className="so-leitor" aria-live="polite">{`${visiveis.length} telas em ${tema}`}</p>
      <div className="galeria">
        {visiveis.map((o) => (
          <button key={o.id} className="cartao" onClick={() => abrir(o.id, visiveis)}>
            <span><img src={arquivo(`obras/${o.id}.jpg`)} width={o.l} height={o.a} alt={`Tela: ${o.titulo}`} loading="lazy" /></span>
            <strong>{o.titulo}</strong>
            <small>{[o.tema, o.ano].filter(Boolean).join(', ')}</small>
            {o.vendida && <em className="selo">Vendida</em>}
          </button>
        ))}
      </div>
    </section>
  );
}
