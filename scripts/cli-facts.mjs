#!/usr/bin/env node
// Writes lib/cli.generated.json: every subcommand of the released piston.exe and its options.
//   git -C <engine repo> show v<version>:src/cli/CLI.cpp | node scripts/cli-facts.mjs > lib/cli.generated.json
// Reads CLI11 add_subcommand/add_option/add_flag calls; run it once per release.
import { readFileSync } from 'node:fs'

const vars = {}, cli = {}, helpers = {}
let cur = null
const keyOf = (v) => (v.parent === 'app_' ? '' : vars[v.parent].name + ' ') + v.name
const addOpts = (sub, spec) => {
  const key = keyOf(vars[sub])
  cli[key] = [...(cli[key] ?? []), ...spec.split(',').map((f) => f.replace(/^!/, ''))]
}
for (const line of readFileSync(0, 'utf8').split('\n')) {
  let m = line.match(/auto\*\s+(\w+)\s*=\s*(\w+)->add_subcommand\(\s*(?:"([\w-]+)")?/)
  if (m) { vars[m[1]] = { name: m[3], parent: m[2] }; cur = m[1]; continue }
  m = line.match(/^\s*"([\w-]+)",\s*"/) // name on the line after add_subcommand(
  if (m && cur && !vars[cur].name) { vars[cur].name = m[1]; continue }
  // a helper lambda that adds options to one subcommand: auto optId = [apply](...)
  m = line.match(/auto\s+(\w+)\s*=\s*\[(\w+)\]/)
  if (m && vars[m[2]]) { helpers[m[1]] = m[2]; continue }
  m = line.match(/(\w+)->add_(?:option|flag)\(\s*"([^"]+)"/)
  if (m && vars[m[1]]) { addOpts(m[1], m[2]); continue }
  m = line.match(/\b(\w+)\(\s*"(-[^"]+)"/)
  if (m && helpers[m[1]]) addOpts(helpers[m[1]], m[2])
}
for (const v of Object.values(vars)) cli[keyOf(v)] ??= []
if (Object.keys(cli).length < 5) throw new Error('cli-facts: found under 5 subcommands; the parser no longer matches CLI.cpp')
process.stdout.write(JSON.stringify(cli, null, 2) + '\n')
