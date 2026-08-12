# Notas de sync — Pauta Diária DS

## Ambiente / handoff do upload
- Esta biblioteca foi **construída e verificada numa sessão Claude Code na web (nuvem)**.
  Nesse ambiente a ferramenta `DesignSync` **não consegue autorizar** (o `/design-login`
  exige terminal interativo), então o **upload para o claude.ai/design não foi feito aqui**.
- Para concluir: rodar o sync a partir de um **Claude Code local logado no Claude Design**.
  Passos: `cd pauta-diaria-ds` → `npm i` → `node build.mjs` → invocar `/design-sync`
  (ou o driver `resync.mjs`). O bundle é regenerado de forma determinística e o upload
  cria um novo projeto de design system.

## Toolchain
- Build: `node build.mjs` (esbuild → `dist/index.es.js` ESM com react external; `tsc`
  → árvore `.d.ts`; copia `src/styles/pauta-diaria.css` → `dist/styles.css`). Determinístico.
- Converter deps em `.ds-sync/`: `esbuild ts-morph @types/react`.
- Render check: chromium **build 1194** vem pré-instalado no contêiner web
  (`/opt/pw-browsers`) → casa com **playwright 1.56.0**. Instalar com
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm i playwright@1.56.0` dentro de `.ds-sync`.
  Localmente, use a versão de playwright que casa com o chromium em cache da máquina.

## Fontes
- **Roboto** (fonte oficial da marca) empacotada via `@fontsource/roboto`, copiada para
  `src/fonts/` — pesos 400/500/700, subsets `latin` e `latin-ext` (cobre acentuação PT).
- O conversor mantém os `@font-face` válidos em `fonts/fonts.css` e **descarta as cópias
  duplicadas/mortas dentro de `_ds_bundle.css`** ("N dead @font-face dropped") — isso é
  esperado e correto (evita sombrear a face funcional). Não é um problema de fonte.

## CSS / tokens
- Stylesheet único (`cfg.cssEntry`): os tokens `:root --pd-*` vivem dentro do
  `_ds_bundle.css`, sem diretório `tokens/` separado — esperado para DS de folha única.

## Known render warns
- Nenhum. Render check 6/6 limpo, sem floor cards, sem grid overflow.

## Re-sync risks (o que pode envelhecer / assumido)
- **Logo (monograma):** o SVG embutido é uma **marca-referência** (aproximação), não o
  glifo oficial. Trocar pelo asset oficial: prop `Logo src="..."` em uso, ou substituir o
  `<svg>` em `src/components/Logo.tsx`. Independente de código upstream.
- **Navy `--pd-navy: #0D1B3E`:** o brandbook não trouxe hex explícito do "azul escuro"
  dos banners; valor escolhido a partir do logo negativo. Confirmar/ajustar com a marca.
- **Imagens das previews** (`ArticleCard`, `Avatar`): SVG inline via data-URI (offline-safe),
  sem assets externos — não quebram sem rede.
- Escopo: 6 componentes (Button, EditorialTag, Avatar, ArticleCard, Header, Logo).
  Novos componentes/verticais podem ser adicionados incrementalmente em re-syncs.
