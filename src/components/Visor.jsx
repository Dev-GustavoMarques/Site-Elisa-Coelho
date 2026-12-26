// Janela que amplia uma tela, com setas e link de WhatsApp da obra.
import { useEffect, useRef } from 'react';
import { arquivo, linkWhatsApp } from '../dados/config.js';

export default function Visor({ aberta, mudar }) {
  const janela = useRef(null);

  // <dialog> só vira janela modal com showModal(); sincroniza com o estado do React.
  useEffect(() => {
    const d = janela.current;
    if (aberta && !d.open) d.showModal();
    if (!aberta && d.open) d.close();
  }, [aberta]);

  const posicao = aberta ? aberta.lista.findIndex((o) => o.id === aberta.id) : -1;
  const obra = aberta?.lista[posicao];

  // Anda pela lista; depois da última volta à primeira.
  const andar = (passo) => {
    const n = aberta.lista.length;
    mudar({ ...aberta, id: aberta.lista[(posicao + passo + n) % n].id });
  };

  return (
    <dialog
      ref={janela}
      aria-labelledby="v-titulo"
      onClose={() => mudar(null)} // cobre o botão Fechar e a tecla Esc
      onClick={(e) => e.target === janela.current && janela.current.close()} // clique no fundo
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') andar(-1);
        if (e.key === 'ArrowRight') andar(1);
      }}
    >
      {obra && (
        <>
          <button className="fechar" onClick={() => janela.current.close()}>Fechar</button>
          <div className="visor-img"><img src={arquivo(`obras/${obra.id}.jpg`)} alt={`Tela: ${obra.titulo}`} /></div>
          <div className="visor-texto">
            <h2 id="v-titulo">{obra.titulo}</h2>
            {/* sem medidas informadas, convida a perguntar em vez de inventar */}
            <p>{[obra.vendida && 'Vendida', obra.ficha || 'Técnica e medidas sob consulta', obra.ano].filter(Boolean).join(', ')}</p>
            {/* texto escrito pela artista, só nas obras que têm */}
            {obra.descricao && <p>{obra.descricao}</p>}
            {obra.projeto && <p>{obra.projeto}</p>}
            <a
              className="botao cheio"
              href={linkWhatsApp(
                obra.vendida
                  ? `Olá, Elisa! Gostei da tela "${obra.titulo}", já vendida. Você faz uma parecida?`
                  : `Olá, Elisa! Vi no seu site a tela "${obra.titulo}" e gostaria de saber mais sobre ela.`,
              )}
            >
              {obra.vendida ? 'Quero uma parecida' : 'Perguntar sobre esta tela'}
            </a>
            <div className="setas">
              <button onClick={() => andar(-1)}>Anterior</button>
              <button onClick={() => andar(1)}>Próxima</button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
