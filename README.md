<div align="center">

<img src="public/favicon.svg" width="112" height="112" alt="Pokemon Universe logo">

# Pokemon Universe

### Every Pokémon TCG expansion, its cards and their market prices

[![CI](https://github.com/iangeldm/pokemon-universe/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/iangeldm/pokemon-universe/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.2.0-10B981)](CHANGELOG.md)
[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)](https://gsap.com/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

A website to explore the Pokémon Trading Card Game: browse the expansions, open one
to see its cards, and check each card's attacks, stats and prices.

- **Expansions** in pages of 20, generated at build time.
- **Each expansion and each card** is rendered on demand and cached at the edge for a day.
- **Market data**: price trends and distribution in charts, for normal, holo and reverse holo.
- **Dark and light mode**, and cards that react to the pointer.

## Stack

[Astro](https://astro.build/) renders the pages on Vercel and [React](https://react.dev/)
handles the interactive parts. [Tailwind CSS](https://tailwindcss.com/) with
[shadcn/ui](https://ui.shadcn.com/) does the interface,
[Recharts](https://recharts.org/) the charts and [GSAP](https://gsap.com/) the motion.
The data comes from the [Pokémon TCG API](https://pokemontcg.io/), through a client that
retries failed requests (`src/libs/pokemon-api.ts`), and the exchange rate from
[Frankfurter](https://frankfurter.dev/). There are no environment variables.

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/pokemon-universe.git
cd pokemon-universe
pnpm install
pnpm dev
```

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:4321` |
| `pnpm build`          | Production build                              |
| `pnpm preview`        | Serve the production build locally            |
| `pnpm check`          | Type check                                    |
| `pnpm sync`           | Regenerate Astro's types                      |
| `pnpm eslint`         | Lint                                          |
| `pnpm eslint:fix`     | Lint and fix                                  |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Structure

```text
src/
├── components/   shared · ui · ui-shadcn · magicui
├── config/       site.ts: identity and SEO
├── features/     home · expansions · cards
├── layouts/      Layout.astro
├── libs/         API client, formatters and utilities
└── pages/        routes and the currency endpoint
```

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |

## Support the project

If Pokemon Universe is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Pokemon%20Universe-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license. Pokémon, its characters, card images
and logos belong to Nintendo, Creatures Inc. and GAME FREAK inc. This is a fan project
without any relation to them.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>
