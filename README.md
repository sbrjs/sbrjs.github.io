# JS Blog

My personal blog powered by [Hugo](https://gohugo.io/) and the [Blist](https://github.com/apvarun/blist-hugo-theme) theme.

## Prerequisites

- [Hugo Extended](https://gohugo.io/installation/) (v0.172.0+)
- [Node.js](https://nodejs.org/) (for TailwindCSS / PostCSS)

If cloning fresh, initialize the theme submodule and install Node dependencies:

```bash
git submodule update --init --recursive
npm install
```

## Usage

Start the local development server (includes drafts):

```bash
make serve
```

Build the production site into `public/`:

```bash
make build
```

Clean generated build artifacts (`public/`, `resources/`, `hugo_stats.json`):

```bash
make clean
```
