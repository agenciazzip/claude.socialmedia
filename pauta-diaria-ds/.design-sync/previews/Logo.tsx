import * as React from 'react';
import { Logo } from '@pauta-diaria/design-system';

export function Principal() {
  return <Logo />;
}

export function Monograma() {
  return <Logo monogram size={56} />;
}

export function Negativa() {
  return (
    <div className="pd-surface-dark" style={{ padding: 24, display: 'inline-flex' }}>
      <Logo variant="negative" />
    </div>
  );
}
