import * as React from 'react';

export type LogoVariant = 'default' | 'negative';

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `default` sobre fundo claro (wordmark navy); `negative` sobre fundo
   *  escuro (wordmark branco). O monograma azul é mantido nos dois. */
  variant?: LogoVariant;
  /** Exibe apenas o monograma "PD" (avatar, favicon, selo). */
  monogram?: boolean;
  /** Altura do monograma em px (o wordmark acompanha). */
  size?: number;
  /** Substitui o monograma embutido por um asset oficial (SVG/PNG). */
  src?: string;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Logotipo da Pauta Diária: monograma "PD" + wordmark "Pauta Diária".
 * O monograma é um SVG embutido (marca-referência); passe `src` para usar
 * o arquivo oficial da marca. Reserve, no mínimo, a altura do monograma
 * como área de respiro em todos os lados.
 */
export const Logo = React.forwardRef<HTMLSpanElement, LogoProps>(function Logo(
  { variant = 'default', monogram = false, size = 36, src, className, ...rest },
  ref,
) {
  const mark = src ? (
    <img
      className="pd-logo__mark"
      src={src}
      alt="Pauta Diária"
      width={size}
      height={size}
      style={{ height: size, width: 'auto' }}
    />
  ) : (
    <svg
      className="pd-logo__mark"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Pauta Diária"
      focusable="false"
    >
      <rect x="1.5" y="1.5" width="45" height="45" rx="8" fill="var(--pd-blue)" />
      <path
        d="M15 12h10.2c4.6 0 7.8 3 7.8 7.3 0 4.3-3.2 7.2-7.8 7.2H21V36h-6V12zm6 5.2v4.6h3.4c1.6 0 2.7-.9 2.7-2.3s-1.1-2.3-2.7-2.3H21z"
        fill="var(--pd-white)"
      />
      <rect x="15" y="31" width="18" height="3" rx="1.5" fill="var(--pd-white)" opacity="0.92" />
    </svg>
  );

  return (
    <span
      ref={ref}
      className={cx('pd-logo', variant === 'negative' && 'pd-logo--negative', className)}
      {...rest}
    >
      {mark}
      {!monogram && (
        <span className="pd-logo__word" style={{ fontSize: Math.round(size * 0.56) }}>
          Pauta
          <br />
          Diária
        </span>
      )}
    </span>
  );
});

Logo.displayName = 'Logo';
