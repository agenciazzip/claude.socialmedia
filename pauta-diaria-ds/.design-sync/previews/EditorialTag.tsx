import * as React from 'react';
import { EditorialTag } from '@pauta-diaria/design-system';

export function Editorias() {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <EditorialTag>Saúde & Inovação</EditorialTag>
      <EditorialTag>Jurídica & Direito</EditorialTag>
      <EditorialTag>Varejo & Consumo</EditorialTag>
    </div>
  );
}

export function Solida() {
  return <EditorialTag variant="solid">Nutrição & Alimentação</EditorialTag>;
}

export function Pro() {
  return <EditorialTag variant="pro">PRO · Previsibilidade</EditorialTag>;
}

export function Variantes() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <EditorialTag variant="soft">Soft</EditorialTag>
      <EditorialTag variant="solid">Solid</EditorialTag>
      <EditorialTag variant="pro">Pro</EditorialTag>
    </div>
  );
}
