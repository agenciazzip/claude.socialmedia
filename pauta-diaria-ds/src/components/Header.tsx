import * as React from 'react';
import { Logo } from './Logo';
import { Button } from './Button';

export interface HeaderNavItem {
  /** Rótulo exibido (ex.: "Saúde", "Jurídica", "PRO"). */
  label: string;
  /** Destino do link. */
  href?: string;
  /** Marca o item como ativo (cor azul). */
  active?: boolean;
}

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Itens de navegação (verticais editoriais). */
  items?: HeaderNavItem[];
  /** Rótulo do CTA à direita. Vazio oculta o botão. */
  ctaLabel?: string;
  /** Handler do CTA (ex.: abrir fluxo de assinatura). */
  onCtaClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const DEFAULT_ITEMS: HeaderNavItem[] = [
  { label: 'Saúde' },
  { label: 'Jurídica' },
  { label: 'Varejo' },
  { label: 'PRO' },
];

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

/**
 * Cabeçalho do portal: logotipo, navegação por verticais editoriais e CTA
 * de assinatura. Fundo branco com borda inferior, largura de container 1200px.
 */
export const Header = React.forwardRef<HTMLElement, HeaderProps>(function Header(
  { items = DEFAULT_ITEMS, ctaLabel = 'Assinar', onCtaClick, className, ...rest },
  ref,
) {
  return (
    <header ref={ref} className={cx('pd-header', className)} {...rest}>
      <div className="pd-header__inner">
        <Logo size={32} />
        <nav className="pd-header__nav" aria-label="Verticais">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href ?? '#'}
              className={cx('pd-header__link', item.active && 'pd-header__link--active')}
            >
              {item.label}
            </a>
          ))}
        </nav>
        {ctaLabel && (
          <div className="pd-header__actions">
            <Button size="sm" onClick={onCtaClick}>
              {ctaLabel}
            </Button>
          </div>
        )}
      </div>
    </header>
  );
});

Header.displayName = 'Header';
