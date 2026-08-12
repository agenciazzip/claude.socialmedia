import * as React from 'react';
import { Avatar } from '@pauta-diaria/design-system';

const photo =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#125adb"/><stop offset="1" stop-color="#0d1b3e"/>' +
      '</linearGradient></defs>' +
      '<rect width="80" height="80" fill="url(#g)"/>' +
      '<circle cx="40" cy="32" r="14" fill="#ffffff" opacity="0.92"/>' +
      '<path d="M14 76c0-15 12-24 26-24s26 9 26 24z" fill="#ffffff" opacity="0.92"/>' +
      '</svg>',
  );

export function Iniciais() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar initials="AP" />
      <Avatar initials="MR" />
    </div>
  );
}

export function ComFoto() {
  return <Avatar src={photo} alt="Foto do autor" />;
}

export function Tamanhos() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar size="sm" initials="AP" />
      <Avatar size="md" initials="AP" />
      <Avatar size="lg" initials="AP" />
    </div>
  );
}
