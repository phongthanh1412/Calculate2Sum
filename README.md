# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Sum Calculator (this project)

This project is a small React app built with Vite that demonstrates controlled inputs, React Hooks (`useState`), basic validation, and event handling. The UI is a simple desktop-styled card that calculates the sum of two numbers.

### Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser (Vite will print the exact URL).

### Build

```bash
npm run build
```

The production-ready files are output to the `dist` directory.

### Deploying (quick notes)

Vercel (recommended):
- Go to https://vercel.com and import the Git repository. Vercel auto-detects Vite projects. Build command: `npm run build`, Publish directory: `dist`.

Netlify:
- In Netlify, create a new site from Git. Set build command `npm run build` and publish directory `dist`.

GitHub Pages (static):
- Build locally (`npm run build`) and push the `dist` contents to the `gh-pages` branch, or use a deployment action that serves the `dist` folder.

If you want, I can prepare a small deployment guide or automate GitHub Pages deploy steps for you.

