# React-Redux-UI

A React + Redux Toolkit + TypeScript app scaffolded with [Vite](https://vite.dev/).

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173/`) in your browser.

## Scripts

- `npm run dev` — start the Vite dev server with hot module reloading.
- `npm run build` — type-check with `tsc` and build a production bundle to `dist/`.
- `npm run preview` — preview the production build locally.
- `npm run lint` — run `oxlint`.

## Tailwind CSS

Tailwind CSS 3 runs through `css.postcss.plugins` in `vite.config.ts`, not
Vite's top-level `plugins` array. The health tracker stylesheet uses the
`@tailwind base`, `@tailwind components`, and `@tailwind utilities` directives.
Template paths in `tailwind.config.js` cover `index.html` and source files under
`src/` so Tailwind can generate the utilities used by the app.

## Project structure

```
src/
  app/
    store.ts     # Redux store configuration
    hooks.ts     # Typed useAppDispatch / useAppSelector hooks
  features/
    greeting/
      greetingSlice.ts  # Example Redux Toolkit slice powering the Hello World page
  App.tsx        # Hello World page reading/updating state via Redux
  main.tsx       # App entry point, wraps <App /> with the Redux <Provider>
```