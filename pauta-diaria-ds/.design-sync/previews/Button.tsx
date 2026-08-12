import * as React from 'react';
import { Button } from '@pauta-diaria/design-system';

export function Principal() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="primary">Assinar</Button>
      <Button variant="primary">Assine grátis</Button>
    </div>
  );
}

export function Secundario() {
  return <Button variant="secondary">Ler análise</Button>;
}

export function SobreFundoEscuro() {
  return (
    <div className="pd-surface-dark" style={{ padding: 24, display: 'flex', gap: 12 }}>
      <Button variant="inverted">Assine grátis</Button>
      <Button variant="primary">Assinar</Button>
    </div>
  );
}

export function Tamanhos() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="md">Padrão</Button>
      <Button size="sm">Compacto</Button>
    </div>
  );
}

export function Desabilitado() {
  return (
    <Button variant="primary" disabled>
      Assinar
    </Button>
  );
}
