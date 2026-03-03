# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    **Prehistoria — The Explorer’s Vault**

    - **What:** A modern, card-based "Dino-pedia" showcasing dinosaurs with images, search, and filtering. Built with React + TypeScript, Tailwind CSS, and Vite.
    - **Why:** Visual, media-rich demo for portfolios that demonstrates fetching external data, responsive layouts, and polished UI components.

    **Features**
    - Search by name and filter by diet (Herbivore / Carnivore).
    - Responsive card grid (1–4 columns depending on screen size).
    - Clean, minimalist card UI using `lucide-react` icons.
    - External API fetching with loading/error states and local mock data fallback.
    - Image fallback and subtle hover/interaction states.

    **Tech**
    - Frontend: React + TypeScript
    - Styling: Tailwind CSS (configured via PostCSS)
    - Bundler: Vite
    - Icons: `lucide-react`

    **Key Files**
    - Main app: [src/App.tsx](src/App.tsx)
    - Card component: [src/components/DinoCard.tsx](src/components/DinoCard.tsx)
    - Local mock data: [src/data/dinoData.ts](src/data/dinoData.ts)
    - Types: [src/types/Dinosaur.ts](src/types/Dinosaur.ts)
    - Global styles / Tailwind: [src/index.css](src/index.css)
    - Tailwind config: [tailwind.config.js](tailwind.config.js)
    - PostCSS config: [postcss.config.js](postcss.config.js)

    **Getting Started**
    1. Install dependencies:

    ```bash
    npm install
    ```

    2. Run the development server:

    ```bash
    npm run dev
    ```

    3. Build for production:

    ```bash
    npm run build
    ```

    4. Preview production build locally:

    ```bash
    npm run preview
    ```

    **Notes & Troubleshooting**
    - Node / Vite compatibility: Vite requires a modern Node.js version. If you see an error about `crypto.hash` or Node engine warnings, either:
      - Upgrade Node to a supported release (recommend Node >= 20.19 or latest LTS), or
      - Use the project's current Vite version (the repo may use a Vite v5 fallback for older Node installs).

    - Tailwind: The project uses the PostCSS plugin integration for Tailwind. If you see PostCSS/Tailwind errors, ensure `@tailwindcss/postcss` is installed and `postcss.config.js` points to it.

    - API source: Live data comes from `https://dinosaur-facts-api.shultzlab.com/dinosaurs`. To switch to local mock data, edit `src/App.tsx` or update the array in `src/data/dinoData.ts`.

    **Development tips**
    - Add more dinosaurs in `src/data/dinoData.ts` following the `Dinosaur` interface in `src/types/Dinosaur.ts`.
    - To add a detail view, implement a modal or route and pass the selected `Dinosaur` object from the card.
    - For production images, replace Unsplash placeholders with curated assets or a CDN.

    **Next ideas**
    - Add pagination / infinite scroll for large datasets
    - Add persistent favorites (localStorage)
    - Add a detail page with maps/timelines for each dinosaur

    **License**
    - This repository contains demo content and images from Unsplash. Check Unsplash usage rules if you change images for production.

    ---
    If you want, I can also add a quick `README` badge, a short demo GIF, or set up an example GitHub Pages preview workflow. Which would you like next?
