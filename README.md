<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/banner-dark.png">
  <img src=".github/images/banner-light.png" alt="Kuorun documentation">
</picture>

# Kuorun documentation

The source of **[docs.kuo.run](https://docs.kuo.run)**, written in MDX for [Mintlify](https://mintlify.com/docs).

| Section | What it answers |
|---|---|
| [Quickstart](quickstart.mdx) | How to verify a first checkpoint |
| [Logs](logs) | How to connect a log, choose witnesses and set a policy |
| [Operators](operators) | How to run a witness and have it accredited |
| [Journal](journal) | How to keep verifiable records of what a program does |
| [Security](security) | What a witness protects from, and what it does not |
| [Reference](reference) | Commands, variables, files and API |

Did you find a mistake? Open an issue or send a change. The page and the sentence are enough.

## What is in this repository

| Path | Contents |
|---|---|
| `docs.json` | Navigation, colours and links |
| `style.css` | Style of the website applied to the theme |
| `snippets/` | Diagrams and the quorum calculator |
| `images/` | Screenshots of the console, one for each theme |

## Preview

```sh
npm i -g mint
mint dev
```

Before you publish a change:

```sh
mint validate
mint broken-links
```

## Licence

The text and the code of this repository have the [MIT licence](LICENSE). It started from the documentation starter of Mintlify, whose notice is kept there.

- The fonts in `fonts/` have the SIL Open Font License, included next to them.
- The name and the logo of Kuorun, and the brands of others, are not covered by the licence.
