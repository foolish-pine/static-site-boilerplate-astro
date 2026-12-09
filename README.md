# static-site-boilerplate-astro

An [Astro](https://astro.build/) starter kit for static site development.

## Features

- [Astro](https://astro.build/) as the framework
- [TypeScript](https://www.typescriptlang.org/) for type checking
- [ESLint](https://eslint.org/) / [Stylelint](https://stylelint.io/) / [Prettier](https://prettier.io/) for linting and formatting
- [Lefthook](https://github.com/evilmartians/lefthook) for pre-commit linting
- [GitHub Actions](https://github.com/features/actions) for linting and building on pull requests and pushes to `main`

## Requirements

- [mise](https://mise.jdx.dev/)

## Setup

```bash
# Install Node.js and pnpm
mise install

# Install dependencies
pnpm i

# Set up Git hooks
pnpm exec lefthook install
```

Then set `site` in `astro.config.ts` to your site URL. The sitemap and `robots.txt` are generated from it.

## Commands

| Command        | Description                   |
| -------------- | ----------------------------- |
| `pnpm dev`     | Start dev server              |
| `pnpm build`   | Production build              |
| `pnpm preview` | Preview build output          |
| `pnpm lint`    | Run type checking and linters |
| `pnpm fix`     | Run linters with auto-fix     |

## Recommended IDE

[Visual Studio Code](https://code.visualstudio.com/) or its forks (e.g. [Cursor](https://www.cursor.com/))

## License

[MIT](./LICENSE)
