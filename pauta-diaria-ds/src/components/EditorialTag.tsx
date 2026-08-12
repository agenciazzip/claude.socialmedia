import * as React from 'react';

export type EditorialTagVariant = 'soft' | 'solid' | 'pro';

export interface EditorialTagProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  /** Aparência da tag. `soft` (azul suave) é o padrão em cards; `solid`
   *  (azul cheio) para destaque; `pro` (navy) para a camada premium. */
  variant?: EditorialTagVariant;
  children?: React.ReactNode;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Tag de editoria — pílula em caixa alta (12px, Roboto Bold) que identifica
 * a vertical de conteúdo (ex.: "Saúde & Inovação", "Jurídica", "PRO").
 */
export const EditorialTag = React.forwardRef<HTMLSpanElement, EditorialTagProps>(
  function EditorialTag({ variant = 'soft', className, children, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cx('pd-tag', `pd-tag--${variant}`, className)}
        {...rest}
      >
        {children}
      </span>
    );
  },
);

EditorialTag.displayName = 'EditorialTag';
