/* ==========================================================================
   DADOS DO SITE
   Produtos (cafés) e máquinas ficam aqui em um só lugar.
   As páginas leem estes arrays e montam os cards com JavaScript,
   então para adicionar um produto basta incluir um objeto novo na lista.
   ========================================================================== */

const PRODUTOS = [
  {
    id: "cafe-em-graos",
    nome: "Café em grãos",
    descricaoCurta: "Notas marcantes para moer na hora.",
    descricao: "Aroma, corpo e frescor para expressos e bebidas à base de café.",
    categoria: "graos",
    preco: 32.9,
    imagem: "assets/img/cafe-graos.jpg",
    alt: "Café expresso sendo extraído da máquina direto na xícara",
  },
  {
    id: "cappuccino-cremoso",
    nome: "Cappuccino cremoso",
    descricaoCurta: "Equilíbrio perfeito entre café e leite.",
    descricao: "Mistura cremosa com toque de cacau, pronta em poucos segundos.",
    categoria: "bebidas",
    preco: 24.9,
    imagem: "assets/img/cappuccino.jpg",
    alt: "Barista fazendo desenho com leite vaporizado em uma xícara de cappuccino",
  },
  {
    id: "capsulas-especiais",
    nome: "Cápsulas especiais",
    descricaoCurta: "Praticidade sem abrir mão do sabor.",
    descricao: "Caixa com 10 cápsulas de blends variados, compatíveis com nossas máquinas.",
    categoria: "capsulas",
    preco: 19.9,
    imagem: "assets/img/capsulas.jpg",
    alt: "Cápsulas de café coloridas organizadas em um suporte",
  },
];

const CATEGORIAS = [
  { id: "todos", nome: "Todos" },
  { id: "graos", nome: "Grãos" },
  { id: "capsulas", nome: "Cápsulas" },
  { id: "bebidas", nome: "Bebidas" },
];

const MAQUINAS = [
  {
    id: "espresso-pro-touch",
    nome: "Máquina Espresso Pro Touch",
    nomeCurto: "Espresso Pro Touch",
    resumo: "Automática, com tela touch e moedor.",
    descricao:
      "Tenha uma experiência de cafeteria todos os dias. Compacta, intuitiva e com sistema de espuma de leite para criar bebidas do seu jeito.",
    preco: 129.9,
    imagem: "assets/img/maquina-pro-touch.jpg",
    alt: "Máquina de café automática preta com tela touch e xícara branca",
    especificacoes: {
      capacidade: "1,2 L de água",
      tipoCafe: "Grãos e moído",
      dimensoes: "34 × 23 × 42 cm",
      idealPara: "Casa e escritório",
    },
    ficha: [
      ["Moedor", "Integrado, reservatório de 1 kg"],
      ["Tela", "Touch de 4,3 polegadas"],
      ["Receitas", "Até 8 bebidas programadas"],
      ["Pressão", "19 bar"],
      ["Potência", "1450 W"],
      ["Voltagem", "127 V ou 220 V"],
      ["Fluxo indicado", "Médio e alto (até 60 xícaras/dia)"],
      ["Manutenção", "Inclusa no aluguel"],
    ],
  },
  {
    id: "compacta-essenza",
    nome: "Compacta Essenza",
    nomeCurto: "Compacta Essenza",
    resumo: "Ideal para casa e escritório.",
    descricao:
      "Máquina compacta com estrutura em aço inox escovado e reservatório removível. Ideal para o dia a dia, com porta-filtro duplo para até 2 xícaras e bandeja de limpeza fácil.",
    preco: 89.9,
    imagem: "assets/img/maquina-compacta-essenza.jpg",
    alt: "Máquina de expresso compacta em inox com porta-filtro e xícara de vidro",
    especificacoes: {
      capacidade: "1 L de água",
      tipoCafe: "Moído",
      dimensoes: "30 × 20 × 31 cm",
      idealPara: "Casa e escritório",
    },
    ficha: [
      ["Porta-filtro", "Duplo, para 1 ou 2 xícaras"],
      ["Bico vaporizador", "Sim, para vaporizar leite"],
      ["Manômetro", "Sim"],
      ["Pressão", "15 bar"],
      ["Potência", "1100 W"],
      ["Voltagem", "127 V ou 220 V"],
      ["Fluxo indicado", "Baixo e médio (até 20 xícaras/dia)"],
      ["Manutenção", "Inclusa no aluguel"],
    ],
  },
];

/* Planos de aluguel — o desconto é aplicado sobre o preço mensal */
const PLANOS = [
  { id: "mensal", nome: "Mensal", detalhe: "Sem fidelidade", desconto: 0 },
  { id: "semestral", nome: "Semestral", detalhe: "10% de desconto", desconto: 0.1 },
  { id: "anual", nome: "Anual", detalhe: "20% de desconto", desconto: 0.2 },
];
