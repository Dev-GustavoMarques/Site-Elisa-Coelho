// Rodapé com Instagram e aviso de direitos sobre as obras.
import { INSTAGRAM } from '../dados/config.js';

export default function Rodape() {
  return (
    <footer>
      <a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noreferrer">
        @{INSTAGRAM}
      </a>
      <p>© Elisa Coelho. Obras e fotos não podem ser reproduzidas sem autorização.</p>
    </footer>
  );
}
