/**
 * ARQUIVO DE DADOS DO ATELIER (Separação de Responsabilidades / Clean Code)
 *
 * Conceito de React: Dados estáticos separados dos componentes.
 * Por que resolve o problema: Em vez de misturar listas enormes dentro do visual (JSX),
 * guardamos os produtos, bairros e horários aqui. Se amanhã o preço de um bolo mudar,
 * você altera em um único lugar e todo o site se atualiza automaticamente.
 */

export const HERO_SLIDES = [
  {
    id: 'entremet-veludo-noir',
    productId: 'entremet-veludo-noir',
    label: 'Destaque 01',
    title: 'Entremet Veludo Noir 70%',
    subtitle: 'Cacau sul-baiano 70%, praliné crocante de avelã e folha de ouro 24k',
    price: 248.0,
    image: '/images/chocolate-cake.jpg',
    alt: 'Bolo artesanal de chocolate belga escuro com ganache brilhante, avelãs e folha de ouro',
  },
  {
    id: 'tartelette-rubi',
    productId: 'tartelette-rubi',
    label: 'Destaque 02',
    title: 'Tartelette Rubi de Framboesa & Pistache',
    subtitle: 'Massa sablée amanteigada, creme mascarpone e frutas vermelhas frescas',
    price: 168.0,
    image: '/images/berry-tartlets.jpg',
    alt: 'Tartelettes de framboesa e amora com creme mascarpone, flores comestíveis e folha de ouro',
  },
  {
    id: 'entremet-pistache-framboesa',
    productId: 'entremet-pistache-framboesa',
    label: 'Destaque 03',
    title: 'Entremet Pistache & Framboesa',
    subtitle: 'Glaçage espelhada de pistache siciliano com framboesas orgânicas da Mantiqueira',
    price: 238.0,
    image: '/images/hero-entremet.jpg',
    alt: 'Entremet de pistache com glaçage espelhada e framboesas frescas sobre mármore',
  },
];

export const HERO_IMAGE = {
  primary: '/images/hero-entremet.jpg',
  fallback: '/images/hero-entremet.jpg',
};

export const CATEGORIES = [
  'Todos',
  'Entremets & Tortas',
  'Tartelettes',
  'Caixas para Presente',
  'Sem Glúten / Zero Açúcar',
];

export const PRODUCTS = [
  {
    id: 'entremet-veludo-noir',
    name: 'Entremet Veludo Noir 70%',
    category: 'Entremets & Tortas',
    description:
      'Mousse intensa de cacau sul-baiano 70%, praliné crocante de avelã e glaçage espelhada.',
    price: 248.0,
    image: '/images/chocolate-cake.jpg',
    fallbackImage: '/images/chocolate-cake.jpg',
    weight: '950 g',
    yield: '8 a 10 fatias',
    ingredients:
      'Cacau origem Bahia 70%, manteiga francesa AOP, avelã do Piemonte, folha de ouro 24k.',
    allergens: 'Lactose, glúten, ovos e oleaginosas (avelã).',
    prepTime: '4 horas (resfriamento lento)',
  },
  {
    id: 'tartelette-rubi',
    name: 'Tartelette Rubi de Framboesa & Pistache',
    category: 'Tartelettes',
    description:
      'Massa sablée amanteigada, creme diplomata de pistache siciliano e compota fresca de framboesa.',
    price: 168.0,
    image: '/images/berry-tartlets.jpg',
    fallbackImage: '/images/berry-tartlets.jpg',
    weight: '620 g (caixa com 4 un.)',
    yield: '4 porções individuais',
    ingredients:
      'Pistache tostado, framboesa orgânica da Mantiqueira, baunilha Bourbon, manteiga extra.',
    allergens: 'Glúten, lactose, ovos e pistache.',
    prepTime: '3 horas',
  },
  {
    id: 'entremet-pistache-framboesa',
    name: 'Entremet Pistache & Framboesa',
    category: 'Entremets & Tortas',
    description:
      'Glaçage espelhada de pistache siciliano, biscuit dacquoise de amêndoas e inserto de framboesa.',
    price: 238.0,
    image: '/images/hero-entremet.jpg',
    fallbackImage: '/images/hero-entremet.jpg',
    weight: '920 g',
    yield: '8 a 10 fatias',
    ingredients:
      'Pasta pura de pistache italiano, framboesa fresca da Mantiqueira, chocolate branco belga.',
    allergens: 'Glúten, lactose, ovos, amêndoas e pistache.',
    prepTime: '4 horas',
  },
  {
    id: 'mil-folhas-madagascar',
    name: 'Mil-Folhas Baunilha de Madagascar',
    category: 'Entremets & Tortas',
    description:
      'Camadas caramelizadas de massa folhada invertida com creme leve de fava de baunilha.',
    price: 215.0,
    image: '/images/mil-folhas.jpg',
    fallbackImage: '/images/mil-folhas.jpg',
    weight: '850 g',
    yield: '6 a 8 fatias',
    ingredients:
      'Fava de baunilha de Madagascar, manteiga francesa Tourage, creme fresco pasteurizado.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: 'Montagem na hora da entrega',
  },
  {
    id: 'opera-gold-avela',
    name: 'Opera Gold & Avelã Piemontesa',
    category: 'Entremets & Tortas',
    description:
      'Biscuit Joconde embebido em espresso de micro-lote, ganache amarga e creme de manteiga.',
    price: 232.0,
    image: '/images/opera-gold.jpg',
    fallbackImage: '/images/opera-gold.jpg',
    weight: '900 g',
    yield: '8 fatias',
    ingredients:
      'Café especial do Cerrado Mineiro, amêndoa moída, chocolate 66%, avelã caramelizada.',
    allergens: 'Glúten, lactose, ovos, amêndoa e avelã.',
    prepTime: '4 horas',
  },
  {
    id: 'coffret-macarons',
    name: 'Coffret Degustação Macarons Reais',
    category: 'Caixas para Presente',
    description:
      'Caixa em papel algodão com 12 macarons artesanais: cacau, pistache, framboesa e flor de sal.',
    price: 154.0,
    image: '/images/coffret-macarons.jpg',
    fallbackImage: '/images/coffret-macarons.jpg',
    weight: '360 g (12 unidades)',
    yield: '12 unidades',
    ingredients:
      'Farinha de amêndoas californiana, ganache de chocolate belga, polpa de framboesa.',
    allergens: 'Amêndoas, ovos e lactose. Não contém glúten.',
    prepTime: 'Pronta-entrega sob agendamento',
  },
  {
    id: 'bolo-brulee-flor-sal',
    name: 'Bolo Brûlée de Flor de Sal',
    category: 'Sem Glúten / Zero Açúcar',
    description:
      'Massa úmida de farinha de amêndoas sem glúten com caramelo salgado maçaricado e flor de sal.',
    price: 196.0,
    image: '/images/bolo-brulee.jpg',
    fallbackImage: '/images/bolo-brulee.jpg',
    weight: '800 g',
    yield: '8 fatias',
    ingredients:
      'Farinha de amêndoas, eritritol orgânico, creme de leite fresco, flor de sal de Mossoró.',
    allergens: 'Amêndoas, ovos e lactose. Sem glúten e zero açúcar refinado.',
    prepTime: '3 horas',
  },
  {
    id: 'entremet-morango-maracuja',
    name: 'Entremet Morango & Maracujá Real',
    category: 'Entremets & Tortas',
    description:
      'Mousse aerada de chocolate branco com coulis ácido de maracujá e morangos orgânicos.',
    price: 228.0,
    image: '/images/entremet-morango.jpg',
    fallbackImage: '/images/entremet-morango.jpg',
    weight: '900 g',
    yield: '8 a 10 fatias',
    ingredients:
      'Chocolate branco 35%, morangos frescos, maracujá da Serra da Canastra, folha de ouro.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: '4 horas',
  },
  {
    id: 'tartelette-limao-merengue',
    name: 'Tartelette Limão Siciliano & Merengue',
    category: 'Tartelettes',
    description:
      'Creme cítrico de limão siciliano sobre massa crocante e merengue suíço maçaricado.',
    price: 158.0,
    image: '/images/tartelette-limao.jpg',
    fallbackImage: '/images/tartelette-limao.jpg',
    weight: '580 g (caixa com 4 un.)',
    yield: '4 porções individuais',
    ingredients:
      'Limão siciliano fresco, manteiga francesa, açúcar orgânico, raspas de limão Tahiti.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: '2 horas',
  },
  {
    id: 'pavlova-maracuja-coco',
    name: 'Pavlova Tropical de Maracujá & Coco',
    category: 'Sem Glúten / Zero Açúcar',
    description:
      'Suspiro crocante por fora e macio por dentro com chantilly de baunilha e maracujá fresco.',
    price: 184.0,
    image: '/images/pavlova-maracuja.jpg',
    fallbackImage: '/images/pavlova-maracuja.jpg',
    weight: '720 g',
    yield: '6 a 8 porções',
    ingredients:
      'Claras pasteurizadas, lascas de coco queimado, polpa de maracujá e baunilha.',
    allergens: 'Ovos e lactose. Sem glúten.',
    prepTime: '3 horas',
  },
  {
    id: 'coffret-caneles-bordeaux',
    name: 'Coffret Canelés de Bordeaux',
    category: 'Caixas para Presente',
    description:
      'Caixa presenteável com 8 canelés de casca caramelizada crocante e interior cremoso.',
    price: 142.0,
    image: '/images/caneles-bordeaux.jpg',
    fallbackImage: '/images/caneles-bordeaux.jpg',
    weight: '480 g (8 unidades)',
    yield: '8 unidades',
    ingredients:
      'Fava de baunilha Bourbon, rum envelhecido, cera de abelha, leite integral e manteiga.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: 'Assados no dia da entrega',
  },
  {
    id: 'paris-brest-avela',
    name: 'Paris-Brest Praliné de Avelã',
    category: 'Entremets & Tortas',
    description:
      'Coroa de massa choux leve recheada com creme mousseline de praliné e amêndoas laminadas.',
    price: 198.0,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/mil-folhas.jpg',
    weight: '780 g',
    yield: '6 a 8 fatias',
    ingredients:
      'Avelãs torradas, amêndoas laminadas, manteiga francesa, creme inglês de baunilha.',
    allergens: 'Glúten, lactose, ovos e oleaginosas.',
    prepTime: '3 horas',
  },
  {
    id: 'torta-basca-queimada',
    name: 'Torta Basca de Queijo & Baunilha',
    category: 'Sem Glúten / Zero Açúcar',
    description:
      'Cheesecake assado em alta temperatura com topo caramelizado e centro cremoso.',
    price: 210.0,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/bolo-brulee.jpg',
    weight: '1,1 kg',
    yield: '10 fatias',
    ingredients:
      'Cream cheese artesanal, queijo minas curado suave, creme de leite fresco, baunilha.',
    allergens: 'Lactose e ovos. Não contém glúten.',
    prepTime: '4 horas (resfriamento)',
  },
  {
    id: 'tartelette-caramelo-salgado',
    name: 'Tartelette Caramelo Salgado & Cacau',
    category: 'Tartelettes',
    description:
      'Base de cacau belga recheada com caramelo toffee de flor de sal e ganache 70%.',
    price: 164.0,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/chocolate-cake.jpg',
    weight: '600 g (caixa com 4 un.)',
    yield: '4 porções individuais',
    ingredients:
      'Chocolate belga 70%, caramelo de manteiga salgada, flor de sal e folha de ouro.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: '3 horas',
  },
  {
    id: 'coffret-trufas-ouro',
    name: 'Coffret Trufas & Pralinés Ouro 24k',
    category: 'Caixas para Presente',
    description:
      'Seleção com 16 bombons e trufas artesanais de chocolate de origem e praliné.',
    price: 178.0,
    image: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/opera-gold.jpg',
    weight: '320 g (16 unidades)',
    yield: '16 unidades',
    ingredients:
      'Cacau 70% sul-baiano, ganache de espresso, avelã caramelizada, pó de ouro comestível.',
    allergens: 'Lactose e oleaginosas. Não contém glúten.',
    prepTime: 'Pronta-entrega sob agendamento',
  },
  {
    id: 'entremet-matcha-pistache',
    name: 'Entremet Matcha Uji & Chocolate Branco',
    category: 'Entremets & Tortas',
    description:
      'Equilíbrio delicado entre chá verde matcha cerimonial japonês e ganache montada.',
    price: 236.0,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/hero-entremet.jpg',
    weight: '880 g',
    yield: '8 fatias',
    ingredients:
      'Matcha cerimonial de Uji, chocolate branco belga, crocante de pistache, biscuit de amêndoas.',
    allergens: 'Glúten, lactose, ovos e pistache.',
    prepTime: '4 horas',
  },
  {
    id: 'saint-honore-caramelo',
    name: 'Saint-Honoré Caramelo & Baunilha',
    category: 'Entremets & Tortas',
    description:
      'Base folhada crocante com profiteroles caramelizados e creme chiboust de baunilha.',
    price: 242.0,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/mil-folhas.jpg',
    weight: '940 g',
    yield: '8 a 10 fatias',
    ingredients:
      'Massa folhada invertida, caramelo âmbar, fava de baunilha Bourbon, chantilly fresco.',
    allergens: 'Glúten, lactose e ovos.',
    prepTime: '4 horas',
  },
  {
    id: 'tartelette-figo-mel',
    name: 'Tartelette Figo Roxo & Mel de Florada',
    category: 'Tartelettes',
    description:
      'Massa amanteigada de amêndoas com creme de mascarpone, figos frescos e mel silvestre.',
    price: 174.0,
    image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=900&q=85',
    fallbackImage: '/images/berry-tartlets.jpg',
    weight: '640 g (caixa com 4 un.)',
    yield: '4 porções individuais',
    ingredients:
      'Figos roxos selecionados, mascarpone artesanal, mel de florada mineira, amêndoas.',
    allergens: 'Glúten, lactose, ovos e amêndoas.',
    prepTime: '3 horas',
  },
];

export const NEIGHBORHOODS = [
  { name: 'Savassi', fee: 22.0 },
  { name: 'Lourdes', fee: 24.0 },
  { name: 'Funcionários', fee: 24.0 },
  { name: 'Santo Agostinho', fee: 26.0 },
  { name: 'Belvedere', fee: 30.0 },
  { name: 'Serra / Mangabeiras', fee: 28.0 },
];

export const TIME_SLOTS = [
  { id: 'manha', label: 'Manhã (09:00 – 12:00)', spots: '4 vagas', cutoffHour: 11, available: true },
  { id: 'tarde', label: 'Tarde (13:00 – 17:00)', spots: '3 vagas', cutoffHour: 16, available: true },
  { id: 'noite', label: 'Noite (18:00 – 20:30)', spots: '2 vagas', cutoffHour: 19, available: true },
];

export const PAYMENT_METHODS = [
  'Pix (confirmação imediata)',
  'Cartão de Crédito na entrega (até 3x sem juros)',
  'Cartão de Débito na entrega',
  'Link de Pagamento (enviado via WhatsApp)',
];

// Valor mínimo para ganhar frete cortesia na região nobre
export const FREE_SHIPPING_THRESHOLD = 450.0;

// Número do WhatsApp oficial do Atelier (formato internacional sem '+' ou espaços)
export const WHATSAPP_NUMBER = '5531999998888';
