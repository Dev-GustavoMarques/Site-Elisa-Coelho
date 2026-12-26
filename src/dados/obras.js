// Lista das telas. A ordem aqui é a ordem da galeria.
//   id     = nome do arquivo em public/obras/ (sem o .jpg)
//   titulo = "Tucano" e "As goiabas da Fazenda Divinópolis" vieram da Elisa;
//            os outros são PROVISÓRIOS, até ela confirmar.
//   ano    = lido na assinatura do quadro (só quando dá para ler)
//   ficha  = técnica e medidas, só quando a Elisa informou
//   l, a   = largura e altura da imagem, para a página não "pular" ao carregar
//   Para marcar como vendida, acrescente: vendida: true
export const obras = [
  {
    id: "tucano", titulo: "Tucano", tema: "Pássaros", ano: 2026, ficha: "Óleo sobre tela, 40 × 40 cm", l: 1080, a: 1080,
    descricao: "Encerrando o ano de 2026 com essa bela tela do \"tucanuçu\", também chamado de tucano-toco, com forte presença no Brasil, incluindo Amazônia e Pantanal.",
    projeto: "Projeto do Studio Elisa Coelho, São Luís, Maranhão.",
  },
  { id: "caravela", titulo: "Caravela ao pôr do sol", tema: "Mar", l: 814, a: 958 },
  { id: "araras", titulo: "Casal de araras", tema: "Pássaros", ano: 2025, l: 864, a: 1074 },
  { id: "girassois", titulo: "Girassóis", tema: "Flores", l: 1082, a: 1076 },
  { id: "veleiro", titulo: "Banco à beira d’água", tema: "Mar", ano: 2026, ficha: "Óleo sobre tela, 30 × 30 cm", l: 888, a: 889 },
  { id: "retrato", titulo: "Olhar", tema: "Retratos", l: 958, a: 1078 },
  { id: "casario", titulo: "Casario colorido", tema: "Casario", l: 1082, a: 1078 },
  { id: "passaro-azul", titulo: "Pássaro azul", tema: "Pássaros", ano: 2026, l: 1084, a: 855 },
  { id: "barco-na-praia", titulo: "Barco na areia", tema: "Mar", ano: 2021, l: 1076, a: 1078 },
  { id: "magnolias", titulo: "Magnólias", tema: "Flores", ano: 2025, l: 954, a: 1196 },
  { id: "cajus", titulo: "Cajus", tema: "Frutas", l: 1082, a: 1078 },
  { id: "por-do-sol", titulo: "Sol entre as serras", tema: "Paisagens", l: 1082, a: 1078 },
  { id: "passaro-colorido", titulo: "Pássaro entre flores", tema: "Pássaros", l: 1082, a: 1078 },
  { id: "barcos", titulo: "Dois barcos", tema: "Mar", l: 1082, a: 1078 },
  { id: "lirio", titulo: "Lírio", tema: "Flores", l: 1078, a: 1058 },
  { id: "dunas", titulo: "Dunas e lagoas", tema: "Paisagens", l: 1082, a: 910 },
  { id: "fazenda", titulo: "Fazenda Divinópolis", tema: "Paisagens", l: 843, a: 838 },
  { id: "goiabas", titulo: "As goiabas da Fazenda Divinópolis", tema: "Frutas", ano: 2026, l: 920, a: 677 },
  { id: "porta-amarela", titulo: "Porta amarela", tema: "Casario", l: 1084, a: 647 },
  { id: "palmeiras", titulo: "Palmeiras ao entardecer", tema: "Mar", ano: 2021, l: 1080, a: 836 },
  { id: "encomenda-chihuahua", titulo: "Retrato de um chihuahua", tema: "Retratos", ficha: "Feita por encomenda", l: 888, a: 1186 },
];
