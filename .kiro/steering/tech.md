# Tech Stack

## Core Technologies
- **React 18.2** - UI framework
- **TypeScript 5.3** - Type-safe JavaScript
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.4** - Utility-first CSS framework

## TypeScript Configuration
- Strict mode enabled
- ES2020 target
- Module resolution: bundler
- Unused locals and parameters checks enabled
- No fallthrough cases in switch statements

## Common Commands

### Development
```bash
npm run dev
```
Starts the Vite development server with hot module replacement.

### Build
```bash
npm run build
```
Compiles TypeScript and builds production bundle. TypeScript compilation must pass before build.

### Type Checking
```bash
npm run lint
```
Runs TypeScript compiler in check mode without emitting files.

### Preview Production Build
```bash
npm run preview
```
Previews the production build locally.

## Build System
- Vite handles bundling and optimization
- PostCSS processes Tailwind CSS
- TypeScript compilation is part of the build pipeline
