#!/usr/bin/env node
/**
 * Fails when practice copy uses banned wording or a dollar amount.
 * Scans src/content and the rest of src (templates, styles) so the
 * public site cannot drift from the content files.
 *
 * The banned list is the four words the practice does not use, plus
 * close inflections. Word boundaries avoid false hits such as "retreat".
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('src');
const TEXT = /\.(md|mdx|json|yml|yaml|astro|css|ts|js|mjs|svg|txt|html)$/i;

const BANNED = [
  'therapies',
  'therapy',
  'therapists',
  'therapist',
  'treatments',
  'treatment',
  'treated',
  'treating',
  'treats',
  'treat',
];

const wordPattern = new RegExp(`\\b(${BANNED.join('|')})\\b`, 'gi');
const ratePattern = /\$\s*\d/;
const packagePattern = /\bpackages?\b/i;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'photos' || entry.name === 'assets') {
        const nested = await walk(full);
        files.push(...nested.filter((file) => !file.includes(`${path.sep}photos${path.sep}`)));
        continue;
      }
      files.push(...(await walk(full)));
    } else if (TEXT.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

function linesOf(text, pattern) {
  const hits = [];
  text.split(/\r?\n/).forEach((line, index) => {
    pattern.lastIndex = 0;
    if (pattern.test(line)) hits.push({ line: index + 1, text: line.trim() });
  });
  return hits;
}

async function scan() {
  const files = await walk(ROOT);
  const problems = [];
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    const rel = path.relative(process.cwd(), file);
    for (const hit of linesOf(text, wordPattern)) {
      problems.push(`${rel}:${hit.line} banned wording: ${hit.text}`);
    }
    for (const hit of linesOf(text, ratePattern)) {
      problems.push(`${rel}:${hit.line} dollar amount: ${hit.text}`);
    }
    for (const hit of linesOf(text, packagePattern)) {
      problems.push(`${rel}:${hit.line} package wording: ${hit.text}`);
    }
  }
  return problems;
}

function selfTest() {
  const cases = [
    ['the word therapy', true],
    ['a therapist visited', true],
    ['please treat this as final', true],
    ['a treatment plan', true],
    ['a great retreat and a strategy', false],
    ['pre-treatment note', true],
    ['Strength-based coaching', false],
  ];
  let failed = 0;
  for (const [sample, expectHit] of cases) {
    wordPattern.lastIndex = 0;
    const hit = wordPattern.test(sample);
    if (hit !== expectHit) {
      console.error(`self-test failed for: ${sample}`);
      failed += 1;
    }
  }
  if (ratePattern.test('hold $500') !== true || ratePattern.test('codes 620') !== false) {
    console.error('self-test failed for dollar amounts');
    failed += 1;
  }
  packagePattern.lastIndex = 0;
  if (packagePattern.test('service packages') !== true || packagePattern.test('packaging notes') !== false) {
    console.error('self-test failed for package wording');
    failed += 1;
  }
  if (failed) process.exit(1);
  console.log('lint:copy self-test passed');
}

if (process.argv.includes('--self-test')) {
  selfTest();
} else {
  const problems = await scan();
  if (problems.length) {
    console.error(`lint:copy found ${problems.length} problem(s):\n`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log('lint:copy passed');
}
