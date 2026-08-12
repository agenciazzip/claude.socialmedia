import * as React from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Iniciais exibidas quando não há imagem (ex.: "AP"). */
  initials?: string;
  /** URL da foto. Quando presente, substitui as iniciais. */
  src?: string;
  /** Texto alternativo da imagem. */
  alt?: string;
  /** Tamanho do avatar. */
  size?: AvatarSize;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Avatar circular. Mostra a foto do autor quando `src` é informado,
 * ou as iniciais sobre fundo navy como fallback editorial.
 */
export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  function Avatar({ initials, src, alt, size = 'md', className, ...rest }, ref) {
    return (
      <span
        ref={ref}
        className={cx(
          'pd-avatar',
          size === 'sm' && 'pd-avatar--sm',
          size === 'lg' && 'pd-avatar--lg',
          className,
        )}
        {...rest}
      >
        {src ? (
          <img className="pd-avatar__img" src={src} alt={alt ?? initials ?? ''} />
        ) : (
          initials
        )}
      </span>
    );
  },
);

Avatar.displayName = 'Avatar';
