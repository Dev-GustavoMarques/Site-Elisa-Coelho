// Monta a página na ordem em que o visitante lê.
import Abertura from './components/Abertura.jsx';
import Galeria from './components/Galeria.jsx';
import Encomendas from './components/Encomendas.jsx';
import Trajetoria from './components/Trajetoria.jsx';
import Rodape from './components/Rodape.jsx';

export default function App() {
  return (
    <>
      <Abertura />
      <main>
        <Galeria />
        <Encomendas />
        <Trajetoria />
      </main>
      <Rodape />
    </>
  );
}
