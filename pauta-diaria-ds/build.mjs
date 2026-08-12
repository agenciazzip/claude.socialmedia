// Deterministic build for the Pauta Diária design system.
//  - esbuild bundles src/index.ts -> dist/index.es.js (ESM, react external)
//  - tsc emits the .d.ts tree the design-sync converter parses for props
//  - the hand-authored stylesheet is copied to dist/styles.css (also the
//    cfg.cssEntry the converter folds into _ds_bundle.css)
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = resolve(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

await build({
  entryPoints: [resolve(root, 'src/index.ts')],
  outfile: resolve(dist, 'index.es.js'),
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  logLevel: 'info',
});

// Declaration tree (dist/index.d.ts + dist/components/*.d.ts).
execFileSync(
  resolve(root, 'node_modules/.bin/tsc'),
  ['--project', resolve(root, 'tsconfig.json')],
  { stdio: 'inherit' },
);

// Ship the stylesheet next to the bundle.
cpSync(resolve(root, 'src/styles/pauta-diaria.css'), resolve(dist, 'styles.css'));

console.log('build ok -> dist/');
