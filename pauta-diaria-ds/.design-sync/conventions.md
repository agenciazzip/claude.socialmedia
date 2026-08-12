## Pauta Diária — como construir com este design system

Portal editorial: contraste **azul (`#125ADB`) + preto sobre branco**, ar limpo,
cantos retos em cards (estilo jornal). Tipografia **Roboto** (700 títulos, 400 corpo).

### Setup
Nenhum provider é necessário. Os estilos são globais via `styles.css` (que já
importa fontes Roboto, tokens e `_ds_bundle.css`). Todo componente importado de
`@pauta-diaria/design-system` já renderiza estilizado. Para peças "negativas"
(sobre fundo escuro), envolva num container com a classe utilitária
`pd-surface-dark` e use `variant="inverted"`/`variant="negative"` onde existir.

### Idioma de estilo
Componentes React com **props tipadas** — estilize pelas props, não por CSS:
- `Button` — `variant`: `primary` | `secondary` | `inverted`; `size`: `md` | `sm`.
- `EditorialTag` — `variant`: `soft` | `solid` | `pro` (tag de editoria, caixa alta).
- `Avatar` — `initials` ou `src`; `size`: `sm` | `md` | `lg`.
- `ArticleCard` — `title`, `category`, `categoryVariant`, `excerpt`, `imageUrl`,
  `author`, `authorInitials`, `date`, `readingTime`, `compact`, `href`.
- `Header` — `items` (`{label, href?, active?}[]`), `ctaLabel`.
- `Logo` — `variant`: `default` | `negative`; `monogram`; `size`; `src` (asset oficial).

Para o SEU layout (grids, seções), use os **CSS custom properties** `--pd-*`:
- Cor: `--pd-blue`, `--pd-blue-hover`, `--pd-navy`, `--pd-text`,
  `--pd-text-secondary`, `--pd-text-support`, `--pd-bg`, `--pd-bg-soft`, `--pd-border`.
- Tipo: `--pd-font-hero|h1|h3|body-lg|body|caption|tag` (+ `--pd-line-*`), família `--pd-font-family`.
- Espaço: `--pd-space-xs|sm|md|lg|xl|2xl` (6·12·18·24·32·48px).
- Raio: `--pd-radius-button` (5px), `--pd-radius-tag` (999px), `--pd-radius-card` (0).
- Layout: `--pd-container` (1200px), `--pd-reading` (720px).

Não invente classes de componente novas; para layout, use os tokens acima.

### Onde está a verdade
Leia `styles.css` (e o `_ds_bundle.css` que ele importa) para tokens e classes
reais, e o `<Nome>.prompt.md` / `<Nome>.d.ts` de cada componente para a API.

### Exemplo
```tsx
import { Header, ArticleCard } from '@pauta-diaria/design-system';

<Header items={[{ label: 'Saúde', active: true }, { label: 'Jurídica' }, { label: 'PRO' }]} />
<main style={{ maxWidth: 'var(--pd-container)', margin: '0 auto', padding: 'var(--pd-space-xl)',
               display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--pd-space-xl)' }}>
  <ArticleCard
    category="Saúde & Inovação"
    title="IA e regulação: o que muda para o setor em 2026"
    excerpt="Análise das novas diretrizes e por que isso importa."
    author="Redação Pauta Diária" authorInitials="AP"
    date="12 ago 2026" readingTime="6 min de leitura"
  />
</main>
```
