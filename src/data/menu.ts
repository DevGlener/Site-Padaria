import { ListMenu } from '@/types/ListMenu'

export const Menu: ListMenu[] = [
  {
    id: 1,
    category: 'paes',
    name: 'Pão da Serra Rústico',
    priceFormatted: 'R$ 28,00',
    description:
      'Farinha orgânica de moinho de pedra, casca dourada e caramelizada com miolo macio e alvéolos generosos.',
    image: '/menu/pao-da-serra-rustico.jpg',
    imageAlt: 'Pão de fermentação natural sobre grade',
    tag: 'Fermentação lenta 24h'
  },
  {
    id: 2,
    category: 'paes',
    name: 'Croissant Tradicional',
    priceFormatted: 'R$ 18,00',
    description:
      'Manteiga pura de alta maturação, folhado leveíssimo com crocância inigualável e aroma tostado refinado.',
    image: '/menu/croissant-tradicional.jpg',
    imageAlt: 'Croissants dourados em prato branco',
    tag: 'Manteiga francesa'
  },
  {
    id: 3,
    category: 'paes',
    name: 'Baguete Tradition',
    priceFormatted: 'R$ 16,00',
    description:
      'Fermentação longa de 36h com levedura selvagem. Crosta fina e crocante com miolo aerado e elástico.',
    image: '/menu/baguete-tradition.jpg',
    imageAlt: 'Baguete artesanal sobre tábua',
    tag: 'Clássico parisiense'
  },
  {
    id: 4,
    category: 'paes',
    name: 'Pão Integral de Grãos',
    priceFormatted: 'R$ 22,00',
    description:
      'Massa rica em fibras com mix de grãos e sementes, textura macia e sabor levemente adocicado.',
    image: '/menu/pao-integral-de-graos.jpg',
    imageAlt: 'Pão integral sobre mesa branca',

    tag: null
  },
  {
    id: 5,
    category: 'salgados',
    name: 'Coxinha de Costela',
    priceFormatted: 'R$ 9,50',
    description:
      'Massa leve e dourada recheada com costela desfiada e temperada, empanada na hora.',
    image: '/menu/coxinha-de-costela.jpg',
    imageAlt: 'Coxinhas de costela sobre tábua',
    tag: 'Feita na hora'
  },
  {
    id: 6,
    category: 'salgados',
    name: 'Coxinha de Bacon com Queijo',
    priceFormatted: 'R$ 9,00',
    description:
      'Recheio cremoso de queijo com pedacinhos de bacon crocante, massa fininha e saborosa.',
    image: '/menu/coxinha-de-bacon-com-queijo.jpg',
    imageAlt: 'Coxinha de bacon com queijo em prato',
    tag: null
  },
  {
    id: 7,
    category: 'salgados',
    name: 'Folhado Salgado Folhetado',
    priceFormatted: 'R$ 12,00',
    description:
      'Massa folhada crocante com recheio artesanal de queijo e ervas finas, assado diariamente.',
    image: '/menu/folhado-salgado-folhetado.jpg',
    imageAlt: 'Folhados salgados em prato branco',

    tag: null
  },
  {
    id: 8,
    category: 'doces',
    name: 'Torta de Frutas Vermelhas',
    priceFormatted: 'R$ 26,00',
    description:
      'Massa sablée crocante, creme pâtissière aromatizado com baunilha e frutas frescas selecionadas.',
    image: '/menu/torta-de-frutas-vermelhas.jpg',
    imageAlt: 'Fatia de torta de frutas vermelhas com chantilly',
    tag: 'Receita da casa'
  },
  {
    id: 9,
    category: 'doces',
    name: 'Cupcake de Chocolate',
    priceFormatted: 'R$ 14,00',
    description: 'Massa fofinha de cacau com cobertura cremosa de ganache e finalização artesanal.',
    image: '/menu/cupcake-de-chocolate.jpg',
    imageAlt: 'Cupcake de chocolate com cobertura cremosa',
    tag: null
  },
  {
    id: 10,
    category: 'bolos',
    name: 'Bolo de Chocolate Belga (fatia)',
    priceFormatted: 'R$ 19,00',
    description: 'Massa úmida de cacau 70% com recheio de ganache e cobertura brilhante.',
    image: '/menu/bolo-de-chocolate-belga-fatia.jpg',
    imageAlt: 'Fatia de bolo de chocolate em prato',
    tag: 'Cacau 70% belga'
  },
  {
    id: 11,
    category: 'bolos',
    name: 'Bolo de Morango com Creme (fatia)',
    priceFormatted: 'R$ 20,00',
    description: 'Massa branca aerada, creme leve de baunilha e morangos frescos por cima.',
    image: '/menu/bolo-de-morango-com-creme-fatia.jpg',
    imageAlt: 'Fatia de bolo com morango em bandeja de madeira',
    tag: null
  },
  {
    id: 12,
    category: 'especiais',
    name: 'Brioche Real de Canela',
    priceFormatted: 'R$ 24,00',
    description: 'Textura suntuosamente amanteigada perfumada com canela e cobertura cremosa.',
    image: '/menu/brioche-real-de-canela.jpg',
    imageAlt: 'Pão doce de canela com cobertura branca',
    tag: 'Receita da serra'
  },
  {
    id: 13,
    category: 'paes',
    name: 'Pão de Centeio Rústico',
    priceFormatted: 'R$ 24,00',
    description:
      'Miolo denso e aromático de centeio com casca grossa e crocante, ideal para frios e queijos.',
    image: '/menu/pao-de-centeio-rustico.jpg',
    imageAlt: 'Pão de centeio rústico sobre tábua',
    tag: 'Centeio integral'
  },
  {
    id: 14,
    category: 'paes',
    name: 'Pão Campagne',
    priceFormatted: 'R$ 26,00',
    description: 'Pão de campanha de casca enfarinhada e miolo úmido, assado em forno de lastro.',
    image: '/menu/pao-campagne.jpg',
    imageAlt: 'Pães campagne fatiados sobre mesa',
    tag: null
  },
  {
    id: 15,
    category: 'paes',
    name: 'Croissant com Mel e Manteiga',
    priceFormatted: 'R$ 19,00',
    description: 'Folhado dourado servido com fio de mel, perfeito para o café da manhã.',
    image: '/menu/croissant-com-mel-e-manteiga.jpg',
    imageAlt: 'Croissant em prato ao lado de pote de mel',
    tag: null
  },
  {
    id: 16,
    category: 'salgados',
    name: 'Croissant de Salmão e Ovos',
    priceFormatted: 'R$ 32,00',
    description: 'Croissant recheado com salmão defumado, ovos mexidos cremosos e folhas frescas.',
    image: '/menu/croissant-de-salmao-e-ovos.jpg',
    imageAlt: 'Croissant recheado com salmão, ovos e alface',
    tag: 'Sugestão do chef'
  },
  {
    id: 17,
    category: 'salgados',
    name: 'Sanduíche de Baguete',
    priceFormatted: 'R$ 26,00',
    description: 'Baguete crocante com queijo, presunto cru e folhas verdes, montado na hora.',
    image: '/menu/sanduiche-de-baguete.jpg',
    imageAlt: 'Sanduíche de baguete com recheio',
    tag: null
  },
  {
    id: 18,
    category: 'doces',
    name: 'Torta de Mirtilo',
    priceFormatted: 'R$ 24,00',
    description: 'Massa amanteigada com recheio generoso de mirtilos e finalização caramelizada.',
    image: '/menu/torta-de-mirtilo.jpg',
    imageAlt: 'Fatia de torta de mirtilo em prato',
    tag: 'Fruta da estação'
  },
  {
    id: 19,
    category: 'doces',
    name: 'Cookie de Chocolate',
    priceFormatted: 'R$ 12,00',
    description: 'Crocante por fora e macio por dentro, com generosas gotas de chocolate.',
    image: '/menu/cookie-de-chocolate.jpg',
    imageAlt: 'Pilha de cookies de chocolate em prato branco',
    tag: null
  },
  {
    id: 20,
    category: 'doces',
    name: 'Copinho de Morango com Creme',
    priceFormatted: 'R$ 16,00',
    description: 'Camadas de creme leve de baunilha e morangos frescos servidos no copo.',
    image: '/menu/copinho-de-morango-com-creme.jpg',
    imageAlt: 'Sobremesa em copo com morangos',
    tag: null
  },
  {
    id: 21,
    category: 'doces',
    name: 'Folhado de Framboesa',
    priceFormatted: 'R$ 15,00',
    description:
      'Massa folhada de manteiga com creme e framboesas, finalizada com açúcar de confeiteiro.',
    image: '/menu/folhado-de-framboesa.jpg',
    imageAlt: 'Folhados com framboesas',
    tag: 'Feito de manhã'
  },
  {
    id: 22,
    category: 'bolos',
    name: 'Bolo de Chocolate Decorado (fatia)',
    priceFormatted: 'R$ 21,00',
    description: 'Camadas de massa de chocolate com cobertura cremosa e decoração artesanal.',
    image: '/menu/bolo-de-chocolate-decorado-fatia.jpg',
    imageAlt: 'Bolo de chocolate decorado',
    tag: null
  },
  {
    id: 23,
    category: 'bolos',
    name: 'Bolo Gelado de Morango (fatia)',
    priceFormatted: 'R$ 21,00',
    description: 'Massa fofinha com creme suave e morangos selecionados, servido gelado.',
    image: '/menu/bolo-gelado-de-morango-fatia.jpg',
    imageAlt: 'Bolo de morango com creme',
    tag: 'Mais pedido'
  },
  {
    id: 24,
    category: 'especiais',
    name: 'Croissant de Amêndoas',
    priceFormatted: 'R$ 22,00',
    description: 'Croissant recheado com creme de amêndoas e finalizado com lascas tostadas.',
    image: '/menu/croissant-de-amendoas.jpg',
    imageAlt: 'Croissants de amêndoas',
    tag: 'Frangipane artesanal'
  },
  {
    id: 25,
    category: 'especiais',
    name: 'Croissant com Morangos',
    priceFormatted: 'R$ 28,00',
    description: 'Croissant servido com morangos frescos e creme, edição para brunch.',
    image: '/menu/croissant-com-morangos.jpg',
    imageAlt: 'Croissant com morangos, garfo e faca',
    tag: 'Edição brunch'
  }
]
