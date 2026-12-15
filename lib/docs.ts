import fs from 'node:fs'
import path from 'node:path'
import { renderMarkdown } from './markdown'
import { release } from './release'
import type { InnerPath } from './structuredData'

/** A docs page, built at build time from the Markdown shipped in the release package */
export interface DocPage {
  path: InnerPath
  /** The <title>: 60 characters at most, counting the " | PISTON" a title without PISTON gets */
  title: string
  description: string
  /** Files under content/docs/<version>/, rendered in this order; none for a page written here */
  files: string[]
  /** TechArticle proficiencyLevel */
  level: 'Beginner' | 'Expert'
}

/** When the docs pages last changed: their sitemap date and TechArticle dateModified */
export const DOCS_MODIFIED = '2026-12-14'

/** Every docs page, in reading order; the previous and next links follow it */
export const DOC_PAGES: DocPage[] = [
  {
    path: '/docs/quick-start/',
    title: 'PISTON Quick Start: First Dyno Pull on Windows',
    description:
      'Run your first PISTON dyno pull on Windows: open a bundled engine in the GUI or with bin\\piston.exe, export the curve to CSV and write an HTML report.',
    files: ['user_guide/quickstart.md', 'user_guide/getting_started.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/engine-configuration/',
    title: 'Engine Configuration File Reference',
    description:
      'The PISTON engine configuration JSON, section by section: geometry, valvetrain, fuel, combustion, intake, forced induction and operating limits.',
    files: ['user_guide/engine_configuration.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/dyno-simulation/',
    title: 'Virtual Dyno: Inertia Pulls and SAE J1349',
    description:
      "How PISTON's virtual dyno works: static and inertia-dyno sweeps, drum mass and radius, ambient conditions, and SAE J1349 or DIN 70020 correction.",
    files: ['user_guide/dyno_simulation.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/interpreting-results/',
    title: 'Interpreting Simulated Power and Torque',
    description:
      "Reading PISTON's output: the CSV columns and units, expected curve shapes, the 5,252 rpm crossover, and the results that signal a configuration error.",
    files: ['user_guide/interpreting_results.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/parts/',
    title: 'Parts Catalogue and Compatibility Checks',
    description:
      'The parts catalogue bundled with PISTON: listing, searching and showing parts, checking which fit a block, and applying them to an engine config.',
    files: ['user_guide/parts_selection.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/workflow/',
    title: 'Simulation Workflow: Comparing Builds',
    description:
      'A day-to-day workflow for PISTON: change one thing at a time, compare sweeps, and know which results to trust from a simulated engine.',
    files: ['user_guide/simulation_workflow.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/cli/',
    title: 'piston.exe Command-Line Reference',
    description:
      "Every command and option of bin\\piston.exe, PISTON's command-line tool, as the release's own --help-all prints them: simulate, run, report, optimize and more.",
    files: [],
    level: 'Beginner',
  },
  {
    path: '/docs/troubleshooting/',
    title: 'PISTON Troubleshooting on Windows',
    description:
      "Fixes for PISTON on Windows: SmartScreen and antivirus warnings, a GUI that won't start, configuration and simulation errors, and files that won't save.",
    files: ['user_guide/troubleshooting.md'],
    level: 'Beginner',
  },
  {
    path: '/docs/limitations/',
    title: 'What PISTON Does Not Model: Known Limitations',
    description:
      "Every simplification in PISTON's engine model: no gas exchange, a calibrated volumetric-efficiency correlation, steady-state friction, and partial boost.",
    files: ['physics/limitations.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/',
    title: 'PISTON Physics Reference',
    description:
      'The physics behind PISTON: the thermodynamic cycle, volumetric efficiency, crank-slider kinematics, forces, friction, and the papers each model cites.',
    files: [],
    level: 'Expert',
  },
  {
    path: '/docs/physics/thermodynamics/',
    title: 'Thermodynamic Cycle Model: Wiebe and Woschni',
    description:
      "PISTON's in-cylinder thermodynamics: the crank-angle cycle, Wiebe heat release, Woschni heat transfer, the specific-heat ratio and the knock integral.",
    files: ['physics/thermodynamics.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/otto-cycle-assumptions/',
    title: 'Otto Cycle Baseline: Assumptions and Limits',
    description:
      "The assumptions of PISTON's analytical Otto-cycle baseline, what each one costs in accuracy, and how the detailed cycle that ships differs from it.",
    files: ['physics/otto_cycle_assumptions.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/volumetric-efficiency/',
    title: 'Volumetric Efficiency Model',
    description:
      'How PISTON estimates volumetric efficiency: a calibrated correlation in rpm, valve area and cam duration, its coefficients and what it does not model.',
    files: ['physics/volumetric_efficiency.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/crank-slider-kinematics/',
    title: 'Crank-Slider Kinematics: Piston Motion',
    description:
      'Piston position, velocity and acceleration from the crank-slider geometry: the exact equations PISTON uses, rod ratio, pin offset and worked values.',
    files: ['physics/crank_slider_kinematics.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/force-analysis/',
    title: 'Force Analysis: Gas and Inertia Loads',
    description:
      'The forces in the crank train as PISTON computes them: gas pressure, reciprocating inertia, rod and side thrust, and crankshaft torque.',
    files: ['physics/force_analysis.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/mechanical/',
    title: 'Mechanical Models: Friction, Oil and Accessories',
    description:
      "PISTON's mechanical-loss models: the friction stack, oil properties, pumping and accessory loads, and which of them the shipped engines use.",
    files: ['physics/mechanical.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/chen-flynn-friction-model/',
    title: 'Chen-Flynn Friction Model (FMEP)',
    description:
      'The Chen-Flynn FMEP correlation PISTON uses for engine friction: its four terms, coefficients, typical values and limits.',
    files: ['physics/chen_flynn_friction_model.md'],
    level: 'Expert',
  },
  {
    path: '/docs/physics/references/',
    title: 'Physics References: Papers and Textbooks Cited',
    description:
      "The literature behind PISTON's models: Heywood, Wiebe, Woschni, Chen and Flynn, the SAE correction standards, and which model cites which source.",
    files: ['physics/references.md'],
    level: 'Expert',
  },
]

/** The docs page at a path */
export function docPage(at: string): DocPage {
  const page = DOC_PAGES.find((p) => p.path === at)
  if (!page) throw new Error(`docs: no docs page at ${at}`)
  return page
}

const DIR = path.join(process.cwd(), 'content', 'docs', release.version)

/** The site page for each shipped file name that the docs link to */
const PUBLISHED: Record<string, string> = {
  ...Object.fromEntries(DOC_PAGES.flatMap((p) => p.files.map((f) => [path.basename(f), p.path]))),
  'accuracy.generated.md': '/docs/accuracy/',
  // the user guide's index, and its overview of the models, which the physics reference covers
  'README.md': '/docs/',
  'physics_models.md': '/docs/physics/',
}

/**
 * A link in the shipped docs, as a site URL; null for a file the site does not publish (the engine
 * source, the build guide), whose link text then shows unlinked
 */
export function docHref(href: string): string | null {
  if (/^(https?:|mailto:|#|\/)/.test(href)) return href
  const [file, hash] = href.split('#')
  const route = PUBLISHED[path.basename(file)]
  if (!route) return null
  return hash ? `${route}#${hash}` : route
}

/** A page's heading (its first file's "# " line) and its HTML */
export function loadDoc(page: DocPage): { heading: string; html: string } {
  const ids = new Map<string, number>()
  let heading = ''
  const html = page.files.map((file, i) => {
    let markdown = fs.readFileSync(path.join(DIR, file), 'utf8')
    if (i === 0) {
      const title = markdown.match(/^# (.+)\r?\n/)
      if (!title) throw new Error(`docs: ${file} does not start with a "# " heading`)
      heading = title[1].trim()
      markdown = markdown.slice(title[0].length)
    }
    return renderMarkdown(markdown, { link: docHref, shift: i === 0 ? 0 : 1, ids })
  })
  return { heading, html: html.join('\n') }
}

/** One command in the release binary's own --help-all output */
export interface CliCommand {
  name: string
  summary: string
  /** Its OPTIONS (or SUBCOMMANDS) block, as the binary prints it */
  help: string
}

/**
 * The commands in a --help-all text that bin\piston.exe printed (content/docs/<version>/cli/):
 * after the first SUBCOMMANDS: line, each command starts at a line holding only its name.
 */
export function cliCommands(file: 'help-all.txt' | 'parts-help-all.txt'): CliCommand[] {
  const lines = fs
    .readFileSync(path.join(DIR, 'cli', file), 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
  const commands: CliCommand[] = []
  for (const line of lines.slice(lines.indexOf('SUBCOMMANDS:') + 1)) {
    if (/^[a-z][a-z-]*$/.test(line)) commands.push({ name: line, summary: '', help: '' })
    else if (!commands.length) continue
    else if (!commands.at(-1)!.summary) commands.at(-1)!.summary = line.trim()
    else commands.at(-1)!.help += `${line}\n`
  }
  if (commands.length < 5) throw new Error(`docs: found under 5 commands in ${file}`)
  for (const c of commands) c.help = c.help.replace(/^\n+|\n+$/g, '')
  return commands
}

/** The options a command's help names (not the ones its descriptions mention) */
export function cliOptions(help: string): string[] {
  return (
    help
      .split('\n')
      .filter((l) => /^ {2}-|^ {10}--/.test(l))
      // the option column is 30 characters wide; a description starts after it on the same line
      .map((l) => (l[29] === ' ' && l[30] && l[30] !== ' ' ? l.slice(0, 30) : l))
      .flatMap((l) => l.match(/--?[a-z][\w-]*/gi) ?? [])
  )
}
