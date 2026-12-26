// Imagem com carregamento: brilho passando (skeleton) até o arquivo chegar,
// depois a foto aparece suavemente.
import { useState } from 'react';

export default function Imagem({ largura, altura, ...props }) {
  const [pronta, setPronta] = useState(false);
  return (
    <span className={pronta ? 'carregador pronta' : 'carregador'}>
      <img
        {...props}
        width={largura}
        height={altura}
        loading="lazy"
        // imagem que já veio do cache pode não disparar o onLoad
        ref={(img) => img?.complete && setPronta(true)}
        onLoad={() => setPronta(true)}
        onError={() => setPronta(true)} // se falhar, mostra o texto alternativo
      />
    </span>
  );
}
