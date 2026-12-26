// Botão de contato reutilizado em toda a página.
import { linkWhatsApp } from '../dados/config.js';

export default function BotaoWhats({ mensagem, children }) {
  const href = linkWhatsApp(mensagem);
  // Sem número configurado o botão aparece apagado, em vez de abrir um link quebrado.
  if (!href) return <span className="botao botao--inativo">{children}</span>;
  return (
    <a className="botao" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
