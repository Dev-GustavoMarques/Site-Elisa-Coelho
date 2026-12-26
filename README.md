# Site Dona Elisa

Site de apresentação e venda das telas da artista Elisa Coelho, com galeria filtrada por tema e contato pelo WhatsApp. Feito com React e Vite.

> Em revisão: a maioria dos títulos é provisória, faltam preços e medidas, e a publicação depende da autorização da artista.

## Como rodar

Precisa do Node.js 20.19 ou mais novo.

```bash
npm install
npm run dev      # abre o site em desenvolvimento
npm run build    # gera a versão final em dist/
npm run preview  # testa a versão final
```

## Como atualizar

- **Obras:** edite `src/dados/obras.js` e coloque a foto em `public/obras/` com o mesmo nome do `id` (`.jpg`).
- **WhatsApp e Instagram:** `src/dados/config.js`.

A explicação de cada arquivo está em [GUIA_DO_CODIGO.md](GUIA_DO_CODIGO.md).

## Direitos

A licença MIT deste repositório vale **somente para o código**. As pinturas, as fotos, o nome e os textos sobre a artista pertencem a Elisa Coelho e não podem ser copiados ou usados sem autorização dela.
