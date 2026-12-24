/** Single source of truth for the project's identity, SEO and author data. */
export const SITE = {
  info: {
    name: "Pokemon Universe",
    description:
      "Pokeworld es un sitio web dedicado a los fanáticos de Pokémon, donde puedes explorar información detallada sobre pokemons, cartas, sets y más."
  },

  author: {
    name: "Angel DM",
    url: "https://iangeldm.com",
    github: "https://github.com/iangeldm",
    twitterHandle: "@iangeldm"
  },

  repository: "https://github.com/iangeldm/pokemon-universe",

  seo: {
    url: "https://pokeworld-red.vercel.app",
    title: "Pokemon Universe",
    titleTemplate: "%s | Pokemon Universe",
    description:
      "Pokeworld es un sitio web dedicado a los fanáticos de Pokémon, donde puedes explorar información detallada sobre pokemons, cartas, sets y más.",
    image: "/assets/images/logo.webp",
    lang: "es",
    locale: "es_CO",
    keywords: [
      "pokémon",
      "pokémon tcg",
      "cartas pokémon",
      "expansiones",
      "precios"
    ]
  }
} as const
