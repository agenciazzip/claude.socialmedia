import * as React from 'react';
import { EditorialTag, type EditorialTagVariant } from './EditorialTag';
import { Avatar } from './Avatar';

export interface ArticleCardProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Título da matéria (renderizado como H3). */
  title: string;
  /** Vertical/editoria exibida na tag superior (ex.: "Saúde & Inovação"). */
  category?: string;
  /** Aparência da tag de editoria. `pro` para conteúdo premium. */
  categoryVariant?: EditorialTagVariant;
  /** Linha de abertura / resumo da matéria. */
  excerpt?: string;
  /** URL da imagem de capa. Sem imagem, mostra um placeholder editorial. */
  imageUrl?: string;
  /** Nome do autor / redação. */
  author?: string;
  /** Iniciais do autor para o avatar (ex.: "AP"). */
  authorInitials?: string;
  /** Foto do autor (sobrepõe as iniciais). */
  authorAvatarUrl?: string;
  /** Data de publicação (texto já formatado). */
  date?: string;
  /** Tempo de leitura (ex.: "6 min de leitura"). */
  readingTime?: string;
  /** Link de destino do card. Quando presente, o título vira âncora. */
  href?: string;
  /** Variante compacta (título menor), para grades secundárias. */
  compact?: boolean;
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function joinMeta(...parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join(' · ');
}

/**
 * Card de notícia editorial. Cantos retos (raio 0), capa 16:9, tag de
 * editoria, título, resumo e assinatura (autor · data · tempo de leitura).
 * É a peça central do portal descrita nas aplicações do brandbook.
 */
export const ArticleCard = React.forwardRef<HTMLElement, ArticleCardProps>(
  function ArticleCard(
    {
      title,
      category,
      categoryVariant = 'soft',
      excerpt,
      imageUrl,
      author,
      authorInitials,
      authorAvatarUrl,
      date,
      readingTime,
      href,
      compact,
      className,
      ...rest
    },
    ref,
  ) {
    const meta = joinMeta(date, readingTime);
    const titleNode = href ? (
      <a href={href} style={{ color: 'inherit', textDecoration: 'none' }}>
        {title}
      </a>
    ) : (
      title
    );

    return (
      <article
        ref={ref}
        className={cx('pd-card', compact && 'pd-card--sm', className)}
        {...rest}
      >
        {imageUrl ? (
          <img className="pd-card__media" src={imageUrl} alt="" />
        ) : (
          <div className="pd-card__media pd-card__media--placeholder">
            Imagem de capa
          </div>
        )}
        <div className="pd-card__body">
          {category && <EditorialTag variant={categoryVariant}>{category}</EditorialTag>}
          <h3 className="pd-card__title">{titleNode}</h3>
          {excerpt && <p className="pd-card__excerpt">{excerpt}</p>}
          {(author || meta) && (
            <div className="pd-card__footer">
              {(authorInitials || authorAvatarUrl) && (
                <Avatar
                  size="sm"
                  initials={authorInitials}
                  src={authorAvatarUrl}
                  alt={author}
                />
              )}
              <span className="pd-card__byline">
                {author && <span className="pd-card__author">{author}</span>}
                {meta && <span className="pd-card__meta">{meta}</span>}
              </span>
            </div>
          )}
        </div>
      </article>
    );
  },
);

ArticleCard.displayName = 'ArticleCard';
