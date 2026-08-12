import * as React from 'react';
import { ArticleCard } from '@pauta-diaria/design-system';

const cover =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#10254f"/><stop offset="1" stop-color="#0d1b3e"/>' +
      '</linearGradient></defs>' +
      '<rect width="640" height="360" fill="url(#g)"/>' +
      '<text x="608" y="332" text-anchor="end" font-family="Roboto,Arial,sans-serif" ' +
      'font-size="150" font-weight="700" fill="#125adb" opacity="0.32">PD</text>' +
      '</svg>',
  );

export function Completo() {
  return (
    <ArticleCard
      category="Saúde & Inovação"
      title="IA e regulação: o que muda para o setor de saúde em 2026"
      excerpt="Análise das novas diretrizes e por que isso importa para gestores, clínicas e pacientes."
      imageUrl={cover}
      author="Redação Pauta Diária"
      authorInitials="AP"
      date="12 ago 2026"
      readingTime="6 min de leitura"
    />
  );
}

export function SemImagem() {
  return (
    <ArticleCard
      compact
      category="Varejo & Consumo"
      title="Consumo desacelera e recoloca preço no centro da decisão"
      author="Redação Pauta Diária"
      authorInitials="MR"
      readingTime="4 min de leitura"
    />
  );
}

export function Premium() {
  return (
    <ArticleCard
      category="PRO · Previsibilidade"
      categoryVariant="pro"
      title="Relatório: cenário regulatório do próximo trimestre"
      excerpt="Análise de previsibilidade regulatória, exclusiva para assinantes PautaDiariaPRO."
      imageUrl={cover}
      date="12 ago 2026"
      readingTime="Exclusivo assinantes"
    />
  );
}
