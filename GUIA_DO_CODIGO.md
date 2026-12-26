# Guia do código

## O que o projeto faz
É um site de uma página que mostra as telas da Elisa Coelho. O visitante filtra por tema e chama no WhatsApp já com o nome da obra na mensagem.

## Arquivo por arquivo

| Arquivo | O que faz | Como faz |
|---|---|---|
| `index.html` | Página base | Tem a div `root` e chama `src/main.jsx` |
| `vite.config.js` | Configura o Vite | Liga o React e usa caminhos relativos |
| `package.json` | Dependências e comandos | Define `dev`, `build` e `preview` |
| `src/main.jsx` | Inicia o site | Coloca o `App` dentro de `root` |
| `src/App.jsx` | Ordem da página | Empilha abertura, galeria, encomendas, trajetória e rodapé |
| `src/dados/obras.js` | Lista das telas | Um bloco por obra: título, tema, foto, medidas, preço, situação |
| `src/dados/config.js` | Contatos | Guarda WhatsApp e Instagram e monta o link com a mensagem |
| `src/components/Abertura.jsx` | Topo | Pega até 5 obras com `destaque` |
| `src/components/Galeria.jsx` | Galeria | Cria os filtros a partir dos temas e mostra as obras do tema escolhido |
| `src/components/Foto.jsx` | Imagem da obra | Mostra o arquivo de `public/obras/` ou um espaço reservado |
| `src/components/BotaoWhats.jsx` | Botão de contato | Fica apagado enquanto não houver número |
| `src/components/Encomendas.jsx` | Pintura sob encomenda | Texto e botão |
| `src/components/Trajetoria.jsx` | Exposições | Lista fixa no próprio arquivo |
| `src/components/Rodape.jsx` | Rodapé | Instagram e aviso de direitos |
| `src/estilos.css` | Visual | Cores, grades e botões, ajustados para celular |

## Como as partes se conectam
`index.html` → `main.jsx` → `App.jsx` → componentes, que leem os dados de `src/dados/`.

## Como rodar e testar
`npm install` e depois `npm run dev`. Antes de publicar, `npm run build`.

## Glossário
- **Componente:** um pedaço da página escrito como função.
- **Build:** a versão pronta para publicar, gerada na pasta `dist/`.
