import { ListMenu } from '@/types/ListMenu'

export const Menu: ListMenu[] = [
  {
    id: 1,
    category: 'paes',
    name: 'Pão da Serra Rústico',
    priceFormatted: 'R$ 28,00',
    description:
      'Farinha orgânica de moinho de pedra, casca dourada e caramelizada com miolo macio e alvéolos generosos.',
    image: 'https://unsplash.com/photos/5T1qy7E28KQ/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/CiVGoF0tCks/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/uWP8t4NOPMw/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/o6Dd2Ix695I/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/eT3gizqOUMI/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/QyOsZnou5jU/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/oSnpMJZBqVI/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/YcNqizLztl8/download?force=true&w=800',
    imageAlt: 'Fatia de torta de frutas vermelhas com chantilly',
    tag: 'Receita da casa'
  },
  {
    id: 9,
    category: 'doces',
    name: 'Cupcake de Chocolate',
    priceFormatted: 'R$ 14,00',
    description: 'Massa fofinha de cacau com cobertura cremosa de ganache e finalização artesanal.',
    image: 'https://unsplash.com/photos/j5XZPGSDyDE/download?force=true&w=800',
    imageAlt: 'Cupcake de chocolate com cobertura cremosa',
    tag: null
  },
  {
    id: 10,
    category: 'bolos',
    name: 'Bolo de Chocolate Belga (fatia)',
    priceFormatted: 'R$ 19,00',
    description: 'Massa úmida de cacau 70% com recheio de ganache e cobertura brilhante.',
    image: 'https://unsplash.com/photos/DfbTQ96K9dY/download?force=true&w=800',
    imageAlt: 'Fatia de bolo de chocolate em prato',
    tag: 'Cacau 70% belga'
  },
  {
    id: 11,
    category: 'bolos',
    name: 'Bolo de Morango com Creme (fatia)',
    priceFormatted: 'R$ 20,00',
    description: 'Massa branca aerada, creme leve de baunilha e morangos frescos por cima.',
    image: 'https://unsplash.com/photos/O1GdQvSG6bc/download?force=true&w=800',
    imageAlt: 'Fatia de bolo com morango em bandeja de madeira',
    tag: null
  },
  {
    id: 12,
    category: 'especiais',
    name: 'Brioche Real de Canela',
    priceFormatted: 'R$ 24,00',
    description: 'Textura suntuosamente amanteigada perfumada com canela e cobertura cremosa.',
    image: 'https://unsplash.com/photos/iEtcPCvEMDI/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/VWQM9MbZDDw/download?force=true&w=800',
    imageAlt: 'Pão de centeio rústico sobre tábua',
    tag: 'Centeio integral'
  },
  {
    id: 14,
    category: 'paes',
    name: 'Pão Campagne',
    priceFormatted: 'R$ 26,00',
    description: 'Pão de campanha de casca enfarinhada e miolo úmido, assado em forno de lastro.',
    image: 'https://unsplash.com/photos/6D9C0lEkYVk/download?force=true&w=800',
    imageAlt: 'Pães campagne fatiados sobre mesa',
    tag: null
  },
  {
    id: 15,
    category: 'paes',
    name: 'Croissant com Mel e Manteiga',
    priceFormatted: 'R$ 19,00',
    description: 'Folhado dourado servido com fio de mel, perfeito para o café da manhã.',
    image: 'https://unsplash.com/photos/K_Fey0KMSqk/download?force=true&w=800',
    imageAlt: 'Croissant em prato ao lado de pote de mel',
    tag: null
  },
  {
    id: 16,
    category: 'salgados',
    name: 'Croissant de Salmão e Ovos',
    priceFormatted: 'R$ 32,00',
    description: 'Croissant recheado com salmão defumado, ovos mexidos cremosos e folhas frescas.',
    image: 'https://unsplash.com/photos/KdwG1eVTj8w/download?force=true&w=800',
    imageAlt: 'Croissant recheado com salmão, ovos e alface',
    tag: 'Sugestão do chef'
  },
  {
    id: 17,
    category: 'salgados',
    name: 'Sanduíche de Baguete',
    priceFormatted: 'R$ 26,00',
    description: 'Baguete crocante com queijo, presunto cru e folhas verdes, montado na hora.',
    image: 'https://unsplash.com/photos/eQqY_KQOqEE/download?force=true&w=800',
    imageAlt: 'Sanduíche de baguete com recheio',
    tag: null
  },
  {
    id: 18,
    category: 'doces',
    name: 'Torta de Mirtilo',
    priceFormatted: 'R$ 24,00',
    description: 'Massa amanteigada com recheio generoso de mirtilos e finalização caramelizada.',
    image: 'https://unsplash.com/photos/aiIANaSK9DQ/download?force=true&w=800',
    imageAlt: 'Fatia de torta de mirtilo em prato',
    tag: 'Fruta da estação'
  },
  {
    id: 19,
    category: 'doces',
    name: 'Cookie de Chocolate',
    priceFormatted: 'R$ 12,00',
    description: 'Crocante por fora e macio por dentro, com generosas gotas de chocolate.',
    image: 'https://unsplash.com/photos/dyjDrasWJ1g/download?force=true&w=800',
    imageAlt: 'Pilha de cookies de chocolate em prato branco',
    tag: null
  },
  {
    id: 20,
    category: 'doces',
    name: 'Copinho de Morango com Creme',
    priceFormatted: 'R$ 16,00',
    description: 'Camadas de creme leve de baunilha e morangos frescos servidos no copo.',
    image: 'https://unsplash.com/photos/OMA0zY5-Vuw/download?force=true&w=800',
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
    image: 'https://unsplash.com/photos/2i9Jl3DdRYM/download?force=true&w=800',
    imageAlt: 'Folhados com framboesas',
    tag: 'Feito de manhã'
  },
  {
    id: 22,
    category: 'bolos',
    name: 'Bolo de Chocolate Decorado (fatia)',
    priceFormatted: 'R$ 21,00',
    description: 'Camadas de massa de chocolate com cobertura cremosa e decoração artesanal.',
    image: 'https://unsplash.com/photos/1jhkaXSIgrk/download?force=true&w=800',
    imageAlt: 'Bolo de chocolate decorado',
    tag: null
  },
  {
    id: 23,
    category: 'bolos',
    name: 'Bolo Gelado de Morango (fatia)',
    priceFormatted: 'R$ 21,00',
    description: 'Massa fofinha com creme suave e morangos selecionados, servido gelado.',
    image: 'https://unsplash.com/photos/0nT08Z-MhiE/download?force=true&w=800',
    imageAlt: 'Bolo de morango com creme',
    tag: 'Mais pedido'
  },
  {
    id: 24,
    category: 'especiais',
    name: 'Croissant de Amêndoas',
    priceFormatted: 'R$ 22,00',
    description: 'Croissant recheado com creme de amêndoas e finalizado com lascas tostadas.',
    image: 'https://unsplash.com/photos/eH9_kZ92LWQ/download?force=true&w=800',
    imageAlt: 'Croissants de amêndoas',
    tag: 'Frangipane artesanal'
  },
  {
    id: 25,
    category: 'especiais',
    name: 'Croissant com Morangos',
    priceFormatted: 'R$ 28,00',
    description: 'Croissant servido com morangos frescos e creme, edição para brunch.',
    image: 'https://unsplash.com/photos/N_enD_8s3nI/download?force=true&w=800',
    imageAlt: 'Croissant com morangos, garfo e faca',
    tag: 'Edição brunch'
  }
]
