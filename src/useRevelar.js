// Mesmo efeito do portfólio: elementos com a classe "revelar" surgem de baixo
// para cima ao entrar na tela e voltam ao estado inicial quando saem por completo.
import { useLayoutEffect } from 'react';

export default function useRevelar() {
  // useLayoutEffect roda antes de a tela ser desenhada, então nada "pisca" antes de sumir
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return; // sem suporte: nada é escondido
    const raiz = document.documentElement;
    raiz.classList.add('animar'); // só com essa classe o CSS esconde os elementos

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.intersectionRatio >= 0.12) {
            // Quem está mais à direita espera um pouco: os pares entram em sequência.
            const atraso = (e.boundingClientRect.left / window.innerWidth) * 0.3;
            e.target.style.setProperty('--atraso', `${Math.max(0, atraso).toFixed(2)}s`);
            e.target.classList.add('visivel');
          } else if (!e.isIntersecting) e.target.classList.remove('visivel');
        });
      },
      { threshold: [0, 0.12] },
    );
    const observar = () => document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));
    observar();
    // O filtro da galeria cria cartões novos: observa também os que chegam depois.
    const mudancas = new MutationObserver(observar);
    mudancas.observe(document.body, { childList: true, subtree: true });

    return () => {
      observador.disconnect();
      mudancas.disconnect();
      raiz.classList.remove('animar');
    };
  }, []);
}
