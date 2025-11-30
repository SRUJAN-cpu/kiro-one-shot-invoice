# Project Structure

## Root Files
- `index.html` - Entry HTML file (Vite uses this as entry point)
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration for source code
- `tsconfig.node.json` - TypeScript configuration for Node.js files
- `tailwind.config.cjs` - Tailwind CSS configuration
- `postcss.config.cjs` - PostCSS configuration

## Source Directory (`src/`)
- `main.tsx` - Application entry point, renders root React component
- `App.tsx` - Main application component
- `index.css` - Global styles and Tailwind directives
- `config.ts` - Application configuration constants

## Code Organization Patterns
- Configuration constants are centralized in `config.ts`
- React components use `.tsx` extension
- Global styles and Tailwind imports in `index.css`
- Strict TypeScript with no unused variables/parameters

## Styling Approach
- Tailwind CSS utility classes for styling
- No CSS modules or styled-components
- Responsive design with Tailwind breakpoints
- Utility-first approach (avoid custom CSS when possible)

## File Naming
- React components: PascalCase (e.g., `App.tsx`)
- Config/utility files: camelCase (e.g., `config.ts`)
- Style files: kebab-case (e.g., `index.css`)
