# TypeScript Node Template

Ein solides, modernes TypeScript-Template für Node (und optional Bun) – mit **funktionierendem Debugging in jeder Konfiguration** über `.vscode/launch.json`.

## Features

- **ESM** (`"type": "module"`) mit `.ts`-Imports im Quellcode – `tsc` schreibt sie beim Build automatisch auf `.js` um (`rewriteRelativeImportExtensions`)
- **Strikte** `tsconfig.json` (strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, …)
- **tsx** als schneller Dev-Runner (mit Watch-Mode)
- **Natives Node Type-Stripping** als Zero-Dependency-Alternative (Node ≥ 22.6)
- **Bun-ready**: gleicher Code läuft unverändert mit `bun run`
- **Vitest** für Tests, **ESLint** (typed linting) + **Prettier**
- Fertige **Launch-Configs** für alle Runner inkl. Tests

## Voraussetzungen

- Node ≥ 20 (für `dev:node` mit nativem Type-Stripping: Node ≥ 22.6)
- Optional: [Bun](https://bun.sh) + VS-Code-Extension `oven.bun-vscode` für Bun-Debugging

## Scripts

| Script              | Was es tut                                      |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | tsx im Watch-Mode (startet bei Änderungen neu)  |
| `npm run dev:tsx`   | Einmalig mit tsx ausführen                      |
| `npm run dev:node`  | Ohne Dependencies: natives Node Type-Stripping  |
| `npm run dev:bun`   | Mit Bun ausführen (falls installiert)           |
| `npm run build`     | Kompiliert nach `dist/` (Tests ausgeschlossen)  |
| `npm start`         | Führt das kompilierte `dist/index.js` aus       |
| `npm test`          | Vitest (einmalig) / `test:watch` für Watch-Mode |
| `npm run typecheck` | Nur Typprüfung, kein Output                     |
| `npm run lint`      | ESLint / `lint:fix` mit Auto-Fix                |
| `npm run format`    | Prettier über das ganze Projekt                 |

## Debugging (F5)

Alle Konfigurationen liegen in `.vscode/launch.json`. Breakpoint in eine `.ts`-Datei setzen, Konfiguration wählen, F5:

| Launch-Config                       | Wofür                                                     |
| ----------------------------------- | --------------------------------------------------------- |
| **Debug: tsx (src/index.ts)**       | Standard: Einstiegspunkt mit tsx debuggen                 |
| **Debug: tsx (current file)**       | Die gerade geöffnete `.ts`-Datei debuggen                 |
| **Debug: node strip-types**         | Ohne Tooling, direkt mit Node (≥ 22.6)                    |
| **Debug: compiled (dist/index.js)** | Baut erst (`preLaunchTask`), debuggt dann via Source Maps |
| **Debug: Vitest (all tests)**       | Alle Tests mit Debugger                                   |
| **Debug: Vitest (current file)**    | Nur die geöffnete Testdatei debuggen                      |
| **Debug: Bun (src/index.ts)**       | Bun-Debugging (braucht Bun + `oven.bun-vscode`-Extension) |
| **Attach: Node (port 9229)**        | An einen laufenden Prozess anhängen (`node --inspect …`)  |

Zusätzlich funktioniert **Auto-Attach**: Im JavaScript-Debug-Terminal von VS Code einfach `npm run dev` starten – Breakpoints greifen sofort.

## Warum kein ts-node?

ts-node (v10) ist mit dem ESM-Loader-API von Node ≥ 20 praktisch kaputt (`ERR_UNKNOWN_FILE_EXTENSION`) und wird kaum noch gepflegt. Die Nachfolger sind:

- **tsx** – gleicher Anwendungsfall, funktioniert einfach, inkl. Source Maps und Watch-Mode
- **Natives Type-Stripping** (`node --experimental-strip-types`) – seit Node 22.6 eingebaut, ab Node 23 sogar ohne Flag

Beide sind hier eingerichtet und debuggbar.

## Als Vorlage für neue Projekte verwenden

Am einfachsten ohne eigenes CLI-Tool:

```bash
# Repo als GitHub-Template markieren (Settings → Template repository), dann:
gh repo create MeinNeuesProjekt --template DEIN_USER/TypescriptTemplate --private --clone

# oder ohne GitHub-Features, nur Dateien kopieren:
npx degit DEIN_USER/TypescriptTemplate MeinNeuesProjekt
cd MeinNeuesProjekt && npm install
```

Danach nur noch `name` in `package.json` anpassen.

## Struktur

```
├── .vscode/            # launch.json, tasks.json, settings, empfohlene Extensions
├── src/
│   ├── index.ts        # Einstiegspunkt
│   └── lib/            # Module + Tests (*.test.ts liegen neben dem Code)
├── dist/               # Build-Output (gitignored)
├── tsconfig.json       # Typprüfung fürs ganze Projekt
├── tsconfig.build.json # Build ohne Testdateien
├── vitest.config.ts
└── eslint.config.js    # Flat Config mit typed linting
```
