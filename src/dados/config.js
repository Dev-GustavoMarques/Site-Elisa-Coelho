// Dados de contato. É o único lugar para trocar telefone e Instagram.
export const WHATSAPP = '5598981311654'; // 55 (Brasil) + 98 (DDD) + número
export const WHATSAPP_EXIBIDO = '(98) 98131-1654';
export const INSTAGRAM = 'elisaartess';

// Monta um link do WhatsApp que já abre com a mensagem escrita.
export const linkWhatsApp = (mensagem) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

// Caminho de um arquivo de public/. BASE_URL mantém certo mesmo numa subpasta.
export const arquivo = (caminho) => `${import.meta.env.BASE_URL}${caminho}`;
