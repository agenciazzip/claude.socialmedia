import * as React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'inverted';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual. `primary` (azul) para a ação principal, `secondary`
   *  (contorno) para ações de apoio, `inverted` sobre fundos escuros. */
  variant?: ButtonVariant;
  /** Tamanho do botão. `md` é o padrão editorial; `sm` para barras densas. */
  size?: ButtonSize;
  /** Ocupa toda a largura do container. */
  block?: boolean;
  /** Ícone opcional à esquerda do rótulo. */
  iconLeft?: React.ReactNode;
  children?: React.ReactNode;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Botão de ação da Pauta Diária. Raio de 5px, tipografia Roboto Medium.
 * Usado em CTAs como "Assinar" (primary) e "Ler análise" (secondary).
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = 'primary', size = 'md', block, iconLeft, className, children, type = 'button', ...rest },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cx(
          'pd-btn',
          `pd-btn--${variant}`,
          size === 'sm' && 'pd-btn--sm',
          block && 'pd-btn--block',
          className,
        )}
        {...rest}
      >
        {iconLeft}
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';
