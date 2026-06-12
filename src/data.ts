export const nicknames = [
  { name: 'Ervilha', emoji: '🫛', color: '#a8e6cf' },
  { name: 'Biblinha', emoji: '🐰', color: '#ffd3e1' },
  { name: 'Cacasha', emoji: '💕', color: '#ffaaa5' },
  { name: 'Caca', emoji: '🌸', color: '#e8c4f0' },
  { name: 'Bixinho', emoji: '🫶', color: '#ffe0b2' },
] as const

export type Photo = {
  src?: string
  caption: string
  date: string
  placeholder?: string
}

export const photos: Photo[] = [
  {
    src: '/images/banho-rio.jpeg',
    caption: 'A gente tomou banho de rio 🌊',
    date: 'A amoreca quase derrubou o pejozinho da ponte',
  },
  {
    src: '/images/sushi.jpeg',
    caption: 'Noite de sushi em casa 🍣',
    date: 'temos que fazer de novo',
  },
  {
    src: '/images/oficializou.jpeg',
    caption: 'Acho que aqui oficializou 💍',
    date: 'O começo de tudo',
  },
  {
    src: '/images/primeiro-mes.jpeg',
    caption: 'Primeiro mês de namoro 💕',
    date: 'aquele dia fique atucanado esperando a picesa',
  },
  {
    src: '/images/ketchup-mostarda-praia.jpeg',
    caption: 'Ketchup e Mostarda na praia 🏖️',
    date: 'Jantando fora do estado — a primeira vez que eu saí dele',
  },
  {
    src: '/images/segundo-mes-boliche.jpeg',
    caption: 'Noite de boliche 🎳',
    date: 'Acho que tu poderia largar o abap e viver de boliche',
  },
  {
    src: '/images/pos-rave.jpeg',
    caption: 'Uma escolha delicada, mas teve o pós rave 🎉',
    date: 'Olha o estado dos pés da pincesa',
  },
  {
    src: '/images/picadao-caseiro.jpeg',
    caption: 'Picadão caseiro 🥩',
    date: 'Ain, eu gosto de coisas bonitas',
  },
  {
    src: '/images/motoca-labirinto.jpeg',
    caption: 'Viagem de motoca 🏍️',
    date: 'passamos pela grade do labiritno',
  },
  {
    src: '/images/motoca-ninho-aguias.jpeg',
    caption: 'Ninho das Águias com você 🦅',
    date: 'Tem que escutar o que a mulher disse sobre os nomes',
  },
  {
    src: '/images/fondue.jpeg',
    caption: 'Teve fondue 🫕',
    date: 'O garçon tava com medo até de passar perto',
  },
  {
    src: '/images/nossos-filhos.jpeg',
    caption: 'Um dos nossos filhos 🐾',
    date: 'A família só cresce',
  },
  {
    placeholder: '🌳',
    caption: 'Nossa árvore',
    date: 'Ficou só na memória',
  },
]
