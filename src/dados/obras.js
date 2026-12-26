// Lista das telas. Para cadastrar uma obra, copie um bloco e preencha.
//   foto:     nome do arquivo em public/obras/ (vazio = espaço reservado)
//   situacao: 'disponivel', 'vendida' ou 'consultar'
//   destaque: true aparece na parede de abertura (as 5 primeiras marcadas)
// Os títulos, temas e situações abaixo são EXEMPLOS: troque pelos dados reais.
const exemplo = (id, tema, destaque = false) => ({
  id,
  titulo: `Obra ${id}`,
  tema,
  foto: '',
  medidas: '',
  preco: '',
  situacao: 'consultar',
  destaque,
});

export const obras = [
  exemplo(1, 'Mar', true),
  exemplo(2, 'Mar', true),
  exemplo(3, 'Paisagem', true),
  exemplo(4, 'Paisagem', true),
  exemplo(5, 'Flores', true),
  exemplo(6, 'Flores'),
  exemplo(7, 'Mar'),
  exemplo(8, 'Paisagem'),
];
