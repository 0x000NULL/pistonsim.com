#!/usr/bin/env node
// Writes the per-engine accuracy table that /docs/accuracy/ offers for download, from the same
// lib/accuracy.generated.json the page renders. Run it after regenerating that file:
//   node scripts/accuracy-csv.mjs
// __tests__/accuracyCsv.test.ts fails when the committed CSV and the JSON disagree.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const facts = JSON.parse(readFileSync('lib/accuracy.generated.json', 'utf8'))
const header = [
  'engine',
  'aspiration',
  'reference_type',
  'reference_hp',
  'simulated_hp',
  'hp_error_pct',
  'reference_lbft',
  'simulated_lbft',
  'tq_error_pct',
  'peak_at_redline',
]
const rows = facts.perEngine.map((e) => [
  e.engine,
  e.aspiration,
  e.reference,
  e.realHp,
  e.simHp,
  e.hpError,
  e.realTq,
  e.simTq,
  e.tqError,
  e.peakAtRedline,
])
// shortcut: no CSV quoting; a value with a comma, quote or line break fails here, so add quoting
// (and teach the test to parse it) the day an engine name needs one
for (const v of rows.flat().map(String))
  if (/[",\r\n]/.test(v)) throw new Error(`accuracy-csv: "${v}" needs CSV quoting`)

const file = `public/data/piston-${facts.version}-accuracy.csv`
mkdirSync('public/data', { recursive: true })
writeFileSync(file, [header, ...rows].map((r) => r.join(',')).join('\n') + '\n')
console.log(`accuracy-csv: wrote ${file} (${rows.length} engines)`)
