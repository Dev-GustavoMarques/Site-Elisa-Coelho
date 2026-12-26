# Guia do código

## O que o projeto faz
É um site de uma página que mostra as telas da Elisa Coelho. O visitante filtra por tema, amplia uma tela e chama no WhatsApp com o nome da obra já na mensagem.

## Arquivo por arquivo

| Arquivo | O que faz | Como faz |
|---|---|---|
| `index.html` | Página base | Tem a div `root` e chama `src/main.jsx` |
| `vite.config.js` | Configura o Vite | Liga o React e usa caminhos relativos |
| `package.json` | Dependências e comandos | Define `dev`, `build` e `preview` |
| `src/main.jsx` | Inicia o site | Coloca o `App` dentro de `root` |
| `src/App.jsx` | Monta a página | Empilha as seções e guarda qual tela está ampliada |
| `src/useRevelar.js` | Surgimento ao rolar | Observa os itens com a classe `revelar`; os da direita entram logo depois dos da esquerda |
| `src/components/Imagem.jsx` | Carregamento das telas | Mostra um brilho até a foto chegar e então a exibe |
| `src/dados/obras.js` | Lista das telas | Um item por obra: título, tema, ano, ficha, tamanho da imagem |
| `src/dados/config.js` | Contatos | WhatsApp, Instagram e funções que montam links e caminhos |
| `src/components/Cabecalho.jsx` | Menu fixo | Links para as seções |
| `src/components/Abertura.jsx` | Parede de 5 telas e chamada | Lê `public/fotos/parede-1` a `parede-5` |
| `src/components/Galeria.jsx` | Galeria | Cria filtros a partir dos temas; clicar abre o visor |
| `src/components/Visor.jsx` | Tela ampliada | Usa `<dialog>`; setas, Esc e clique no fundo |
| `src/components/Destaque.jsx` | Fazenda Divinópolis | Texto e duas telas que abrem o visor |
| `src/components/Encomendas.jsx` | Retratos sob encomenda | Pares foto/pintura e três passos |
| `src/components/Trajetoria.jsx` | Exposições | Lista fixa no próprio arquivo |
| `src/components/Contato.jsx` | Contato | Botão do WhatsApp, telefone e Instagram |
| `src/estilos.css` | Visual e animações | Fundo roxo escuro, laranja do pôr do sol, ajustes para celular |
| `src/fontes/` | Fonte Archivo | Arquivo local, sem depender de outro site |
| `public/obras/` | Fotos das telas | Nome do arquivo = `id` da obra |
| `public/fotos/` | Demais fotos | Parede, encomendas e retratos da artista |

## Como as partes se conectam
`main.jsx` → `App.jsx` → componentes, que leem `src/dados/`. Galeria e Destaque pedem ao `App` para abrir uma tela, e o `Visor` mostra.

## Como rodar e testar
`npm install` e depois `npm run dev`. Antes de publicar, `npm run build`.

## Glossário
- **Componente:** um pedaço da página escrito como função.
- **Build:** a versão pronta para publicar, gerada na pasta `dist/`.
