import * as React from 'react';
import { Header } from '@pauta-diaria/design-system';

export function Padrao() {
  return (
    <Header
      items={[
        { label: 'Saúde', active: true },
        { label: 'Jurídica' },
        { label: 'Varejo' },
        { label: 'PRO' },
      ]}
    />
  );
}

export function ComVerticais() {
  return (
    <Header
      ctaLabel="Assine grátis"
      items={[
        { label: 'Beleza' },
        { label: 'Consultoria' },
        { label: 'Jurídica' },
        { label: 'Nutrição' },
        { label: 'Saúde', active: true },
        { label: 'PRO' },
      ]}
    />
  );
}
