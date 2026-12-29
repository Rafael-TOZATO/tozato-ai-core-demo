import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../app/page.tsx', import.meta.url), 'utf8');
const layout = await readFile(new URL('../app/layout.tsx', import.meta.url), 'utf8');
const config = await readFile(new URL('../next.config.ts', import.meta.url), 'utf8');
const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');

test('interface identifies itself as a demo', () => {
  assert.match(page, /AMBIENTE DEMO/);
  assert.match(page, /não executa um modelo de IA/);
});

test('demo does not claim local access or real inference', () => {
  assert.match(page, /sem conectar serviços, modelos ou dados reais/);
  assert.match(readme, /Não conecta ao Ollama, Qwen, OpenCode ou a modelos locais/);
  assert.match(readme, /não executa inferência de IA/);
});

test('document language is Brazilian Portuguese', () => {
  assert.match(layout, /lang="pt-BR"/);
});

test('baseline security response headers are configured', () => {
  assert.match(config, /X-Content-Type-Options/);
  assert.match(config, /Referrer-Policy/);
  assert.match(config, /X-Frame-Options/);
  assert.match(config, /Permissions-Policy/);
  assert.match(config, /poweredByHeader: false/);
});

test('interactive prompt is controlled and empty submissions are disabled', () => {
  assert.match(page, /value={prompt}/);
  assert.match(page, /disabled={!prompt\.trim\(\)}/);
});

test('no credential-like values are embedded in the demo page', () => {
  assert.doesNotMatch(page, /(?:sk-[A-Za-z0-9]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|AKIA[A-Z0-9]{16})/);
});
