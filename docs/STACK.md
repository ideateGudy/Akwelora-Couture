# STACK.md — Installed Package Versions

Recorded at T0 (`npm ls --depth=0`).

| Package | Version |
|---|---|
| `next` | `16.4.6` |
| `react` | `19.3.0` |
| `react-dom` | `19.3.0` |
| `tailwindcss` | `4.3.3` |
| `@tailwindcss/turbopack` | `4.3.3` |
| `typescript` | `5.9.3` |
| `gsap` | `3.15.1` |
| `@gsap/react` | `2.1.2` |
| `lucide-react` | `1.83.0` |
| `eslint` | `9.39.5` |
| `eslint-config-next` | `16.4.6` |
| `@types/node` | `20.19.43` |
| `@types/react` | `19.3.3` |
| `@types/react-dom` | `19.3.0` |

## Notes

- `cacheComponents: true` is enabled in `next.config.ts`.
- `.agent/**` is excluded in `eslint.config.mjs` and `tsconfig.json`.
- Unused `create-next-app` template SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`) were removed.
