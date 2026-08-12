# Pauta Diária — Design System

Biblioteca de componentes React + TypeScript da **Pauta Diária** (portal de conteúdo
estratégico, notícias e análises inteligentes), derivada do Brandbook v1.0 (Agência ZZIP).
Feita para sincronizar com o **Claude Design** (claude.ai/design) via `/design-sync`, para
que o agente de design construa telas usando os componentes reais da marca.

## Componentes
`Button` · `EditorialTag` · `Avatar` · `ArticleCard` · `Header` · `Logo`

Tokens: cor (azul `#125ADB` + preto sobre branco, navy `#0D1B3E`), tipografia Roboto,
espaçamento 6·12·18·24·32·48, raios (botão 5px, tag 999px, card 0), grid 1200/720.

## Build
```bash
npm install
node build.mjs        # -> dist/index.es.js + dist/*.d.ts + dist/styles.css
```

## Sincronizar com o Claude Design
O upload precisa de um **Claude Code local logado no Claude Design** (o login não roda em
sessões web/nuvem). Depois do build:

```bash
cd pauta-diaria-ds
npm install
node build.mjs
# no Claude Code local:
/design-sync
```

Isso regenera o pacote e cria/atualiza um projeto de design system no claude.ai/design.

## Trocar o logo pelo asset oficial
O monograma "PD" embutido é uma marca-referência. Use o arquivo oficial:
```tsx
<Logo src="/caminho/logo-pauta-diaria.svg" />
```

Detalhes de sync e riscos em [`.design-sync/NOTES.md`](.design-sync/NOTES.md).
