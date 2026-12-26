// Dados de contato. É o único lugar para trocar telefone e Instagram.
export const WHATSAPP = ''; // só números, com 55 e DDD. Ex.: 5511999999999
export const INSTAGRAM = 'elisaartess';

// Monta o link do WhatsApp com a mensagem já escrita.
// Sem número cadastrado devolve null, para o site não apontar para um contato errado.
export function linkWhatsApp(mensagem) {
  if (!WHATSAPP) return null;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
}
