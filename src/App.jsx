// Monta a página e guarda qual tela está ampliada no visor.
import { useState } from 'react';
import Cabecalho from './components/Cabecalho.jsx';
import Abertura from './components/Abertura.jsx';
import Galeria from './components/Galeria.jsx';
import Destaque from './components/Destaque.jsx';
import Encomendas from './components/Encomendas.jsx';
import Trajetoria from './components/Trajetoria.jsx';
import Contato from './components/Contato.jsx';
import Visor from './components/Visor.jsx';
import { obras } from './dados/obras.js';
import useRevelar from './useRevelar.js';

export default function App() {
  // null = visor fechado. Senão: { id da obra aberta, lista em que as setas navegam }
  const [aberta, setAberta] = useState(null);
  useRevelar(); // liga o surgimento ao rolar
  const abrir = (id, lista = obras) => setAberta({ id, lista });

  return (
    <>
      <a className="pular" href="#telas">Ir para as telas</a>
      <div className="progresso" aria-hidden="true" />
      <Cabecalho />
      <main>
        <Abertura />
        <Galeria abrir={abrir} />
        <Destaque abrir={abrir} />
        <Encomendas />
        <Trajetoria />
        <Contato />
      </main>
      <footer className="faixa">
        <p>© 2026 Elisa Coelho. As obras e imagens pertencem à artista.</p>
      </footer>
      <Visor aberta={aberta} mudar={setAberta} />
    </>
  );
}
