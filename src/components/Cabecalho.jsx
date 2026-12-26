// Topo fixo com o menu.
export default function Cabecalho() {
  return (
    <header>
      <a className="marca" href="#inicio">Elisa Coelho</a>
      <nav aria-label="Seções da página">
        <a href="#telas">Telas</a>
        <a href="#encomendas">Encomendas</a>
        <a href="#trajetoria">Trajetória</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}
