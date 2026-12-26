// Exposições da artista. Confirmar nomes e anos com ela antes de publicar.
const exposicoes = [
  { titulo: 'Vida e Mar', detalhe: 'Exposição individual' },
  { titulo: 'Basileia, Suíça', detalhe: 'Exposição coletiva, 2026' },
];

export default function Trajetoria() {
  return (
    <section id="trajetoria">
      <h2>Trajetória</h2>
      <ul>
        {exposicoes.map((e) => (
          <li key={e.titulo}>
            <strong>{e.titulo}</strong>: {e.detalhe}
          </li>
        ))}
      </ul>
    </section>
  );
}
