'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { m } from 'framer-motion'
import {
  FaRocket,
  FaBook,
  FaCog,
  FaDatabase,
  FaFileExport,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronRight,
  FaTerminal,
  FaChartLine,
  FaCheckCircle,
  FaExclamationTriangle,
} from 'react-icons/fa'
import Breadcrumb from '@/components/Breadcrumb'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/Card'
import StructuredData from '@/components/StructuredData'
import { fadeInUp } from '@/lib/animations'
import { release, accuracyParagraph, freeAnswer, platformLine } from '@/lib/release'
import { breadcrumbs, pageGraph } from '@/lib/structuredData'

interface DocSection {
  id: string
  title: string
  icon: React.ComponentType<{ className?: string }>
  description: string
  content: React.ReactNode
}

export default function DocsPage(): React.ReactElement {
  const [expandedSection, setExpandedSection] = useState<string | null>('getting-started')

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id)
  }

  const docSections: DocSection[] = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: FaRocket,
      description: 'Installation and your first simulation',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Installation</h3>
            <p className="text-text-secondary mb-4">
              Download the Windows installer or the portable ZIP from the{' '}
              <Link
                href="/download/"
                className="text-accent-primary hover:text-accent-tertiary underline"
              >
                download page
              </Link>
              . The download includes a GUI (
              <code className="text-accent-tertiary px-1">bin\piston-gui.exe</code>) and a
              command-line tool (<code className="text-accent-tertiary px-1">bin\piston.exe</code>).
            </p>
            <p className="text-sm text-text-tertiary mb-4">{platformLine}</p>
            <div className="bg-background-secondary p-4 border-l-4 border-accent-primary">
              <p className="text-sm">
                <strong>System Requirements:</strong>
              </p>
              <ul className="text-sm text-text-secondary mt-2 space-y-1">
                <li>• 64-bit Windows</li>
                <li>• x86-64 CPU with SSE4.2 and POPCNT (the x86-64-v2 baseline)</li>
                <li>• OpenGL 3.3 for the GUI; the command-line tool needs no GPU</li>
                <li>• About 20 MB of disk space</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Your First Simulation</h3>
            <p className="text-text-secondary mb-4">
              In the GUI, open <strong>File → Load Example</strong>, pick an engine and choose{' '}
              <strong>Simulation → Run Simulation</strong>. The steps below do the same with the
              command-line tool.
            </p>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2 flex items-center gap-2">
                  <span
                    className="flex items-center justify-center w-6 h-6 bg-accent-primary text-black font-bold rounded-full text-sm"
                    aria-hidden="true"
                  >
                    1
                  </span>{' '}
                  Open PowerShell in the PISTON Folder
                </h4>
                <p className="text-text-secondary text-sm">
                  Use the unzipped folder, or{' '}
                  <code className="text-accent-tertiary px-1">C:\Program Files\PISTON</code> if you
                  used the installer. Program Files is not writable without administrator rights, so
                  the commands below write to your home folder (
                  <code className="text-accent-tertiary px-1">$HOME</code>).
                </p>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2 flex items-center gap-2">
                  <span
                    className="flex items-center justify-center w-6 h-6 bg-accent-primary text-black font-bold rounded-full text-sm"
                    aria-hidden="true"
                  >
                    2
                  </span>{' '}
                  Check a Bundled Engine
                </h4>
                <code className="block bg-black text-accent-tertiary p-3 font-mono text-sm mt-2">
                  bin\piston.exe validate -c data\engines\ford_coyote_50.json
                </code>
                <p className="text-text-secondary text-sm mt-2">
                  Loads the Ford Coyote 5.0 configuration and prints{' '}
                  <code className="text-accent-tertiary px-1">
                    [OK] Configuration is VALID: Ford Coyote 5.0
                  </code>
                  .
                </p>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2 flex items-center gap-2">
                  <span
                    className="flex items-center justify-center w-6 h-6 bg-accent-primary text-black font-bold rounded-full text-sm"
                    aria-hidden="true"
                  >
                    3
                  </span>{' '}
                  Run Simulation
                </h4>
                <code className="block bg-black text-accent-tertiary p-3 font-mono text-sm mt-2">
                  bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o $HOME\coyote.csv
                </code>
                <p className="text-text-secondary text-sm mt-2">
                  Sweeps the engine to its redline (7500 RPM for the Coyote), prints torque and
                  power at each step and the peaks, and writes the curve to coyote.csv.
                </p>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2 flex items-center gap-2">
                  <span
                    className="flex items-center justify-center w-6 h-6 bg-accent-primary text-black font-bold rounded-full text-sm"
                    aria-hidden="true"
                  >
                    4
                  </span>{' '}
                  Write a Report
                </h4>
                <code className="block bg-black text-accent-tertiary p-3 font-mono text-sm mt-2">
                  bin\piston.exe report -c data\engines\ford_coyote_50.json -o $HOME\coyote.html
                </code>
                <p className="text-text-secondary text-sm mt-2">
                  Writes a self-contained HTML report with the engine spec, the curve and the peaks.{' '}
                  <code className="text-accent-tertiary px-1">bin\piston.exe --help</code> lists
                  every command.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-accent-primary/10 border-2 border-accent-primary p-6">
            <h4 className="font-mono font-bold mb-3 flex items-center gap-2">
              <FaCheckCircle className="text-accent-primary" />
              Next Steps
            </h4>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                • Explore the <strong>User Manual</strong> section below for detailed commands
              </li>
              <li>
                • Learn about the <strong>Parts Database</strong> to customize your build
              </li>
              <li>
                • Read the{' '}
                <Link
                  href="/faq/"
                  className="text-accent-primary hover:text-accent-tertiary underline"
                >
                  FAQ
                </Link>{' '}
                for platform, accuracy and licence questions
              </li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'user-manual',
      title: 'User Manual',
      icon: FaBook,
      description: 'The command-line tool and its output',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Command Line Interface</h3>
            <p className="text-text-secondary mb-4">
              The GUI has configuration, results, live dashboard, parts, comparison and settings
              panels. It is alpha: unvalidated and incomplete (
              <Link
                href="/faq/#gui"
                className="text-accent-primary hover:text-accent-tertiary underline"
              >
                more about the GUI
              </Link>
              ). This manual covers the command-line tool,{' '}
              <code className="text-accent-tertiary px-1">bin\piston.exe</code>. Run it from
              PowerShell in the PISTON folder, and write output files to your home folder as the
              examples do.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-4">Core Commands</h3>
            <div className="space-y-4">
              {[
                {
                  command: 'validate',
                  description: 'Check an engine configuration file',
                  usage: 'bin\\piston.exe validate -c <config.json> [-v]',
                  examples: ['bin\\piston.exe validate -c data\\engines\\ford_coyote_50.json'],
                },
                {
                  command: 'simulate',
                  description:
                    'Run a dyno simulation and print the curve and peaks; -o also writes the curve to a CSV file',
                  usage:
                    'bin\\piston.exe simulate -c <config.json> [-o <curve.csv>] [--rpm-start <rpm>] [--rpm-end <rpm>] [--correction <standard>]',
                  examples: [
                    'bin\\piston.exe simulate -c data\\engines\\ford_coyote_50.json -o $HOME\\coyote.csv',
                    'bin\\piston.exe simulate -c data\\engines\\ls3_stock.json --rpm-start 2000 --rpm-end 6500',
                  ],
                },
                {
                  command: 'report',
                  description:
                    'Write a self-contained HTML report (spec, curve, peaks) for a configuration',
                  usage:
                    'bin\\piston.exe report -c <config.json> [-o <report.html>] [--rpm-start <rpm>] [--rpm-end <rpm>] [--correction <standard>]',
                  examples: [
                    'bin\\piston.exe report -c data\\engines\\ford_coyote_50.json -o $HOME\\coyote.html',
                  ],
                },
                {
                  command: 'run',
                  description: 'Simulate an inertia-dyno pull and write the results to CSV or JSON',
                  usage: 'bin\\piston.exe run -c <config.json> -o <file> [--format csv|json|both]',
                  examples: [
                    'bin\\piston.exe run -c data\\engines\\ford_coyote_50.json -o $HOME\\run.json --format json',
                  ],
                },
                {
                  command: 'export',
                  description:
                    'Convert a results file written by run between CSV and JSON; the format comes from the -o extension',
                  usage: 'bin\\piston.exe export -i <results file> -o <output.csv|output.json>',
                  examples: ['bin\\piston.exe export -i $HOME\\run.json -o $HOME\\run.csv'],
                },
                {
                  command: 'parts',
                  description:
                    'Query the bundled parts catalogue (list, search, show, compatible) or apply catalogued parts to an engine config; see the Parts Database Guide below',
                  usage: 'bin\\piston.exe parts <list|search|show|compatible|apply>',
                  examples: [] as string[],
                },
                {
                  command: 'version',
                  description: 'Print the version; include it in bug reports',
                  usage: 'bin\\piston.exe version [-v]',
                  examples: ['bin\\piston.exe version'],
                },
              ].map((cmd, index) => (
                <div key={index} className="border-2 border-dashed border-border p-4">
                  <h4 className="font-mono font-bold text-accent-primary mb-2">{cmd.command}</h4>
                  <p className="text-text-secondary text-sm mb-3">{cmd.description}</p>
                  <div className="mb-3">
                    <p className="text-xs text-text-tertiary mb-1">Usage:</p>
                    <code className="block bg-black text-accent-tertiary p-2 font-mono text-xs">
                      {cmd.usage}
                    </code>
                  </div>
                  {cmd.examples.length > 0 && (
                    <div>
                      <p className="text-xs text-text-tertiary mb-1">Examples:</p>
                      {cmd.examples.map((example, i) => (
                        <code
                          key={i}
                          className="block bg-black text-accent-tertiary p-2 font-mono text-xs mb-1"
                        >
                          {example}
                        </code>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-text-secondary text-sm mt-4">
              <code className="text-accent-tertiary px-1">bin\piston.exe --help</code> lists every
              command, including <code className="text-accent-tertiary px-1">optimize</code>,{' '}
              <code className="text-accent-tertiary px-1">validate-dyno</code> and{' '}
              <code className="text-accent-tertiary px-1">wizard</code>;{' '}
              <code className="text-accent-tertiary px-1">bin\piston.exe --help-all</code> shows the
              help for every command.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Understanding Output</h3>
            <div className="bg-background-secondary p-4">
              <h4 className="font-mono font-bold mb-3">
                Sample output (Ford Coyote 5.0, PISTON {release.version}):
              </h4>
              <pre className="bg-black text-accent-tertiary p-4 font-mono text-xs overflow-x-auto">
                {`> bin\\piston.exe simulate -c data\\engines\\ford_coyote_50.json
...
     RPM  Torque(Nm)Torque(ft-lb)   Power(HP)
--------------------------------------------
    1000        91.1        67.2        12.8
    1250       130.6        96.3        22.9
    1500       196.9       145.3        41.5
...
    7000       469.7       346.5       461.7
    7250       455.0       335.6       463.2
    7500       439.7       324.3       463.1

[OK] Peak Power:  463.2 HP @ 7250 RPM
[OK] Peak Torque: 389.3 lb-ft (527.8 Nm) @ 5250 RPM`}
              </pre>
              <div className="mt-4 text-sm text-text-secondary space-y-2">
                <p>
                  <strong>RPM:</strong> Engine speed. The sweep ends at the engine&apos;s redline
                  unless you pass <code className="text-accent-tertiary px-1">--rpm-end</code>.
                </p>
                <p>
                  <strong>Torque (Nm, ft-lb):</strong> Engine torque in newton-metres and pound-feet
                </p>
                <p>
                  <strong>Power (HP):</strong> Power in horsepower
                </p>
                <p>
                  <strong>Correction:</strong>{' '}
                  <code className="text-accent-tertiary px-1">--correction</code> on{' '}
                  <code className="text-accent-tertiary px-1">simulate</code> and{' '}
                  <code className="text-accent-tertiary px-1">report</code> picks a correction
                  standard: SAE_J1349, DIN_70020, JIS, ECE, ISO_1585, NONE or STD. Without it,{' '}
                  <code className="text-accent-tertiary px-1">report</code> labels its output
                  &quot;correction: None (uncorrected)&quot;.
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'configuration',
      title: 'Configuration Reference',
      icon: FaCog,
      description: 'Engine parameters and settings',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Engine Configuration File</h3>
            <p className="text-text-secondary mb-4">
              An engine is a JSON file. The bundled engines are in{' '}
              <code className="text-accent-tertiary px-1">data\engines</code>: copy one, change one
              section at a time and check it with{' '}
              <code className="text-accent-tertiary px-1">validate</code>.{' '}
              <code className="text-accent-tertiary px-1">bin\piston.exe wizard</code> builds a new
              configuration interactively from a bundled engine of the same class.
            </p>
            <div className="bg-background-secondary p-4">
              <h4 className="font-mono font-bold mb-3">
                Excerpt from data\engines\ls3_stock.json (some keys omitted):
              </h4>
              <pre className="bg-black text-accent-tertiary p-4 font-mono text-xs overflow-x-auto">
                {`{
  "name": "LS3",
  "manufacturer": "General Motors",
  "family": "GM Gen IV Small Block",
  "geometry": {
    "cylinders": 8,
    "layout": "v",
    "bore_mm": 103.25,
    "stroke_mm": 92.0,
    "compression_ratio": 10.7,
    "connecting_rod_length_mm": 158.75,
    "pin_offset_mm": 0.0,
    "firing_order": [1, 8, 7, 2, 6, 5, 4, 3]
  },
  "valvetrain": {
    "intake_valve_diameter_mm": 55.0,
    "exhaust_valve_diameter_mm": 49.0,
    "intake_valves_per_cylinder": 1,
    "exhaust_valves_per_cylinder": 1,
    "intake_cam_duration_deg": 204.0,
    "exhaust_cam_duration_deg": 211.0,
    "lobe_separation_angle_deg": 116.0,
    "intake_centerline_deg": 115.0,
    "head_type": "performance_2v"
  },
  "fuel": {
    "type": "gasoline91",
    "density_kg_per_L": 0.73,
    "stoichiometric_ratio": 14.7,
    "lower_heating_value_J_per_kg": 43500000.0
  },
  "operating_limits": {
    "idle_rpm": 650.0,
    "redline_rpm": 6600.0,
    ...
  },
  ...
}`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-4">Configuration Parameters</h3>
            <div className="space-y-4">
              {[
                {
                  section: 'geometry',
                  params: [
                    { name: 'cylinders', unit: 'integer', desc: 'Cylinder count' },
                    { name: 'bore_mm', unit: 'mm', desc: 'Cylinder bore diameter' },
                    { name: 'stroke_mm', unit: 'mm', desc: 'Crank stroke' },
                    {
                      name: 'compression_ratio',
                      unit: 'dimensionless',
                      desc: 'Static geometric compression ratio',
                    },
                    {
                      name: 'connecting_rod_length_mm',
                      unit: 'mm',
                      desc: 'Center-to-center rod length',
                    },
                    {
                      name: 'firing_order',
                      unit: 'array of integers',
                      desc: 'Cylinder firing sequence; its length must equal the cylinder count',
                    },
                  ],
                },
                {
                  section: 'valvetrain',
                  params: [
                    {
                      name: 'intake_valve_diameter_mm',
                      unit: 'mm',
                      desc: 'Per-valve intake head diameter',
                    },
                    {
                      name: 'exhaust_valve_diameter_mm',
                      unit: 'mm',
                      desc: 'Per-valve exhaust head diameter',
                    },
                    {
                      name: 'intake_cam_duration_deg',
                      unit: 'crank degrees',
                      desc: 'Total intake-valve open duration',
                    },
                    {
                      name: 'exhaust_cam_duration_deg',
                      unit: 'crank degrees',
                      desc: 'Total exhaust-valve open duration',
                    },
                    {
                      name: 'lobe_separation_angle_deg',
                      unit: 'crank degrees',
                      desc: 'Cam-lobe separation angle (LSA); a larger LSA means less overlap',
                    },
                  ],
                },
                {
                  section: 'fuel',
                  params: [
                    {
                      name: 'type',
                      unit: 'string',
                      desc: 'A label such as "gasoline91"; it does not switch any model',
                    },
                    {
                      name: 'density_kg_per_L',
                      unit: 'kg/L',
                      desc: 'Mass density at standard conditions',
                    },
                    {
                      name: 'stoichiometric_ratio',
                      unit: 'dimensionless',
                      desc: 'Mass air/fuel ratio for complete combustion (about 14.7 for gasoline)',
                    },
                    {
                      name: 'lower_heating_value_J_per_kg',
                      unit: 'J/kg',
                      desc: 'Energy released per unit mass, lower-heating-value basis (J/kg, not MJ/kg)',
                    },
                  ],
                },
                {
                  section: 'operating_limits',
                  params: [
                    {
                      name: 'redline_rpm',
                      unit: 'rpm',
                      desc: "The engine's rev limit, and the default sweep end for run, simulate, report and optimize",
                    },
                  ],
                },
              ].map((section, index) => (
                <div key={index} className="border-2 border-dashed border-border p-4">
                  <h4 className="font-mono font-bold text-accent-primary mb-3">
                    {section.section}
                  </h4>
                  <div className="space-y-2">
                    {section.params.map((param, i) => (
                      <div key={i} className="text-sm">
                        <code className="text-accent-tertiary font-mono">{param.name}</code>
                        <span className="text-text-tertiary ml-2">({param.unit})</span>
                        <p className="text-text-secondary ml-4 mt-1">{param.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-text-secondary text-sm mt-4">
              <code className="text-accent-tertiary px-1">simulate</code> takes ambient conditions
              as options: <code className="text-accent-tertiary px-1">--ambient-temp</code> (K),{' '}
              <code className="text-accent-tertiary px-1">--ambient-pressure</code> (Pa) or{' '}
              <code className="text-accent-tertiary px-1">--altitude</code> (m), and{' '}
              <code className="text-accent-tertiary px-1">--humidity</code> (0–1).
            </p>
          </div>

          <div className="bg-background-secondary border-l-4 border-accent-primary p-4">
            <p className="text-sm flex items-start gap-2">
              <FaExclamationTriangle className="text-accent-primary mt-1 flex-shrink-0" />
              <span>
                <strong>Important:</strong> Run{' '}
                <code className="text-accent-tertiary px-1">validate</code> after you edit a
                configuration. An unknown or misspelt key is a load error that names the key.
              </span>
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'parts-database',
      title: 'Parts Database Guide',
      icon: FaDatabase,
      description: 'Bundled engines, fuels and the parts catalogue',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-xl font-bold mb-3">What&apos;s in the Download</h3>
            <p className="text-text-secondary mb-4">
              Release {release.version} bundles {release.contents.engines} engine configurations,{' '}
              {release.contents.fuels} fuels and a {release.contents.parts}-part catalogue. The
              parts data is alpha and is still being audited.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="border-2 border-dashed border-accent-primary p-4">
                <h4 className="font-mono font-bold mb-2">{release.contents.engines} Engines</h4>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• GM LS1, LS3 and LT4</li>
                  <li>• Ford Coyote 5.0 and Flathead V8</li>
                  <li>• Honda B18C, F20C, K20A and K24A2</li>
                  <li>• Toyota 2JZ-GTE and 4A-GE</li>
                  <li>• Nissan RB26DETT, BMW S54, Mazda BP</li>
                  <li>• Three diesels (partial support, not validated)</li>
                </ul>
              </div>
              <div className="border-2 border-dashed border-accent-primary p-4">
                <h4 className="font-mono font-bold mb-2">{release.contents.parts} Parts</h4>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• Engine blocks and cylinder heads</li>
                  <li>• Pistons, connecting rods and crankshafts</li>
                  <li>• Camshafts and intake manifolds</li>
                  <li>• Turbochargers and superchargers</li>
                </ul>
              </div>
              <div className="border-2 border-dashed border-accent-primary p-4">
                <h4 className="font-mono font-bold mb-2">{release.contents.fuels} Fuels</h4>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• 87, 89, 91 and 93 AKI pump gasoline</li>
                  <li>• Race gas (100 and 110) and avgas 100LL</li>
                  <li>• E85, ethanol, methanol and nitromethane</li>
                  <li>• Propane, CNG, hydrogen and diesel</li>
                </ul>
              </div>
            </div>
            <p className="text-text-secondary text-sm mt-4">
              The engines are in <code className="text-accent-tertiary px-1">data\engines</code> and
              the fuels in <code className="text-accent-tertiary px-1">data\fuels</code>. See also{' '}
              <Link
                href="/faq/#engines-and-parts"
                className="text-accent-primary hover:text-accent-tertiary underline"
              >
                which engines and parts are included
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Browsing Parts</h3>
            <p className="text-text-secondary mb-3">
              Each of these is a subcommand of{' '}
              <code className="text-accent-tertiary px-1">bin\piston.exe parts</code>. Their options
              are in{' '}
              <code className="text-accent-tertiary px-1">docs\user_guide\parts_selection.md</code>{' '}
              in the download.
            </p>
            <div className="mt-3 bg-background-secondary p-4">
              <pre className="text-accent-tertiary font-mono text-xs overflow-x-auto">
                {`list         List parts from database
search       Search for parts
show         Show detailed part information
apply        Apply catalogued parts to an engine config and write the result
compatible   Find compatible parts`}
              </pre>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Compatibility Checking</h3>
            <p className="text-text-secondary mb-3">
              PISTON&apos;s compatibility checker tests a combination of parts for:
            </p>
            <ul className="space-y-2 text-text-secondary">
              <li className="flex items-start gap-2">
                <FaCheckCircle className="w-4 h-4 text-accent-primary mt-1 flex-shrink-0" />
                <span>
                  <strong>Head to Block:</strong> Bore within 0.5 mm and bore spacing within 1.0 mm
                </span>
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="w-4 h-4 text-accent-primary mt-1 flex-shrink-0" />
                <span>
                  <strong>Rod Ratio:</strong> Warns when the rod length is unusual for the stroke
                  and rejects unreasonable combinations
                </span>
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="w-4 h-4 text-accent-primary mt-1 flex-shrink-0" />
                <span>
                  <strong>Deck Height:</strong> Checks that the crank, rod and piston stack fits the
                  block&apos;s deck height
                </span>
              </li>
              <li className="flex items-start gap-2">
                <FaCheckCircle className="w-4 h-4 text-accent-primary mt-1 flex-shrink-0" />
                <span>
                  <strong>Bearings and Pins:</strong> Main and rod bearings, and wrist pins, must
                  match within 0.05 mm
                </span>
              </li>
            </ul>
            <p className="text-text-secondary text-sm mt-4">
              <code className="text-accent-tertiary px-1">parts compatible</code> finds the cylinder
              heads that fit an engine block, and{' '}
              <code className="text-accent-tertiary px-1">parts apply</code> writes catalogued parts
              into an engine config only if the whole build validates.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'export',
      title: 'Export & Integration',
      icon: FaFileExport,
      description: 'Data export and workflow integration',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Export Formats</h3>
            <p className="text-text-secondary mb-4">
              PISTON writes the curve to CSV, full results to CSV or JSON, and one-page HTML
              reports.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold text-accent-primary mb-2">CSV Export</h4>
                <p className="text-sm text-text-secondary mb-3">
                  Universal format for Excel, Google Sheets, MATLAB, Python pandas, R, etc.
                </p>
                <code className="block bg-black text-accent-tertiary p-2 font-mono text-xs mb-2">
                  bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o $HOME\coyote.csv
                </code>
                <div className="bg-background-secondary p-2 mt-2">
                  <pre className="text-xs font-mono">
                    {`RPM,Torque_Nm,Torque_lbft,Power_HP
1000.00,91.13,67.21,12.80
1250.00,130.62,96.34,22.93
1500.00,196.94,145.26,41.49
...`}
                  </pre>
                </div>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold text-accent-primary mb-2">JSON Export</h4>
                <p className="text-sm text-text-secondary mb-3">
                  <code className="text-accent-tertiary px-1">run</code> simulates an inertia-dyno
                  pull and writes its results as CSV or JSON.{' '}
                  <code className="text-accent-tertiary px-1">export</code> converts a{' '}
                  <code className="text-accent-tertiary px-1">run</code> results file between the
                  two, taking the format from the{' '}
                  <code className="text-accent-tertiary px-1">-o</code> extension.
                </p>
                <pre className="bg-black text-accent-tertiary p-2 font-mono text-xs mb-2 overflow-x-auto">
                  {`bin\\piston.exe run -c data\\engines\\ford_coyote_50.json -o $HOME\\run.json --format json
bin\\piston.exe export -i $HOME\\run.json -o $HOME\\run.csv`}
                </pre>
              </div>
            </div>

            <div className="border-2 border-dashed border-border p-4 mt-4">
              <h4 className="font-mono font-bold text-accent-primary mb-2">HTML Report</h4>
              <p className="text-sm text-text-secondary mb-3">
                A self-contained page with the engine spec, the test conditions, peak power and
                torque, a power and torque chart and the full curve table. Open it in a browser or
                print it to PDF.
              </p>
              <code className="block bg-black text-accent-tertiary p-2 font-mono text-xs">
                bin\piston.exe report -c data\engines\ford_coyote_50.json -o $HOME\coyote.html
              </code>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-3">Integration Examples</h3>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2">Excel / Google Sheets Analysis</h4>
                <ol className="text-sm text-text-secondary space-y-2 list-decimal list-inside">
                  <li>
                    Export data:{' '}
                    <code className="text-accent-tertiary px-1">
                      bin\piston.exe simulate -c data\engines\ford_coyote_50.json -o
                      $HOME\coyote.csv
                    </code>
                  </li>
                  <li>Open CSV in Excel or Google Sheets</li>
                  <li>Create charts: Select columns → Insert → Chart → Line Chart</li>
                  <li>Plot power and torque curves against RPM</li>
                  <li>Compare multiple configurations side-by-side</li>
                </ol>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2">Python / MATLAB Analysis</h4>
                <p className="text-sm text-text-secondary mb-2">
                  Load CSV data for advanced analysis and visualization:
                </p>
                <div className="bg-background-secondary p-3">
                  <p className="text-xs text-text-tertiary mb-1">Python (pandas + matplotlib):</p>
                  <pre className="bg-black text-accent-tertiary p-2 font-mono text-xs">
                    {`import pandas as pd
import matplotlib.pyplot as plt

# Load data
df = pd.read_csv('coyote.csv')

# Plot power curve
plt.plot(df['RPM'], df['Power_HP'])
plt.xlabel('RPM')
plt.ylabel('Power (HP)')
plt.title('Ford Coyote 5.0 Power Curve')
plt.show()`}
                  </pre>
                </div>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2">Dyno Comparison Workflow</h4>
                <ol className="text-sm text-text-secondary space-y-2 list-decimal list-inside">
                  <li>
                    Export PISTON simulation:{' '}
                    <code className="text-accent-tertiary px-1">
                      bin\piston.exe simulate -c my_engine.json -o $HOME\sim.csv
                    </code>
                  </li>
                  <li>Export real dyno data from your dyno software</li>
                  <li>Load both datasets in Excel/Python</li>
                  <li>Plot on same graph to compare simulated vs. actual</li>
                  <li>Compare peak power, peak torque and the RPM of each</li>
                </ol>
              </div>

              <div className="border-2 border-dashed border-border p-4">
                <h4 className="font-mono font-bold mb-2">Build Planning Spreadsheet</h4>
                <p className="text-sm text-text-secondary mb-2">
                  Create a master spreadsheet with:
                </p>
                <ul className="text-sm text-text-secondary space-y-1 ml-4">
                  <li>• Multiple configuration exports (Stock, Stage 1, Stage 2, etc.)</li>
                  <li>• Parts cost estimates</li>
                  <li>• Power gains per dollar spent</li>
                  <li>• Side-by-side comparison charts</li>
                  <li>• Budget tracking and ROI analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'faq',
      title: 'Frequently Asked Questions',
      icon: FaQuestionCircle,
      description: 'Common questions and troubleshooting',
      content: (
        <div className="space-y-6">
          <div>
            <p className="text-text-secondary mb-4">
              For more questions and full answers, see the{' '}
              <Link
                href="/faq/"
                className="text-accent-primary hover:text-accent-tertiary underline font-mono"
              >
                FAQ page
              </Link>
              .
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xl font-bold mb-4">Quick Reference</h3>
            <div className="space-y-4">
              {[
                {
                  q: 'How accurate is PISTON?',
                  a: accuracyParagraph,
                  anchor: 'accuracy',
                },
                {
                  q: 'Can I use PISTON for forced induction?',
                  a: `Partly. Release ${release.version} includes turbocharger and supercharger models with compressor maps, but boosted results are not yet validated.`,
                  anchor: 'forced-induction',
                },
                {
                  q: 'What file format should I use for export?',
                  a: 'CSV (simulate -o) for spreadsheets and plotting, the HTML report (report -o) for a one-page summary, and JSON (run --format json) for scripts. A CSV does not record the test conditions or the correction standard.',
                },
                {
                  q: 'How do I report a bug?',
                  a: (
                    <>
                      Open an issue on{' '}
                      <a
                        href="https://github.com/pistonsim/piston/issues/new?template=bug_report.md"
                        className="text-accent-primary hover:text-accent-tertiary underline"
                      >
                        GitHub
                      </a>
                      , or email support@pistonsim.com, with the version (
                      <code className="text-accent-tertiary px-1">bin\piston.exe version</code>),
                      what you ran and what happened.
                    </>
                  ),
                  anchor: 'report-a-bug',
                },
                {
                  q: 'Is PISTON free to use commercially?',
                  a: freeAnswer,
                  anchor: 'is-it-free',
                },
                {
                  q: 'Can I build my own engine?',
                  a: 'Yes. Copy a bundled configuration from data\\engines, edit it (see the Configuration Reference above) and check it with validate, or run bin\\piston.exe wizard, which builds one interactively from a bundled engine of the same class.',
                },
              ].map((faq, index) => (
                <div key={index} className="border-2 border-dashed border-border p-4">
                  <h4 className="font-mono font-bold mb-2">{faq.q}</h4>
                  <p className="text-text-secondary text-sm">{faq.a}</p>
                  {faq.anchor && (
                    <Link
                      href={`/faq/#${faq.anchor}`}
                      className="inline-block mt-2 text-accent-primary hover:text-accent-tertiary underline text-sm"
                    >
                      Full answer in the FAQ
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-background-secondary p-6">
            <h4 className="font-mono font-bold mb-4">Need More Help?</h4>
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <FaQuestionCircle className="text-accent-primary" />
                <span>
                  Check the{' '}
                  <Link
                    href="/faq/"
                    className="text-accent-primary hover:text-accent-tertiary underline"
                  >
                    complete FAQ
                  </Link>{' '}
                  for detailed answers
                </span>
              </p>
              <p className="flex items-center gap-2">
                <FaBook className="text-accent-primary" />
                <span>
                  Visit the{' '}
                  <Link
                    href="/help/"
                    className="text-accent-primary hover:text-accent-tertiary underline"
                  >
                    Help Center
                  </Link>{' '}
                  for troubleshooting guides
                </span>
              </p>
              <p className="flex items-center gap-2">
                <FaExclamationTriangle className="text-accent-primary" />
                <span>
                  Report a bug on{' '}
                  <a
                    href="https://github.com/pistonsim/piston/issues/new?template=bug_report.md"
                    className="text-accent-primary hover:text-accent-tertiary underline"
                  >
                    GitHub
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-accent-primary text-lg">📧</span>
                <span>
                  Email:{' '}
                  <a
                    href="mailto:support@pistonsim.com"
                    className="text-accent-primary hover:text-accent-tertiary underline"
                  >
                    support@pistonsim.com
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <>
      {/* Here, not in app/docs/layout.tsx: that layout also wraps the pages nested under /docs/ */}
      <StructuredData data={pageGraph('/docs/')} />
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none min-h-screen bg-black text-white"
      >
        {/* Hero Section */}
        <section className="container-custom py-20 md:py-32">
          <Breadcrumb items={breadcrumbs('/docs/')} className="mb-8" />
          <m.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-mono text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              DOCUMENTATION
            </h1>
            <p className="text-lg md:text-xl text-text-secondary mb-12">
              Install PISTON, run a simulation from the GUI or the command line, and read the
              results.
            </p>
          </m.div>
        </section>

        {/* Documentation Sections */}
        <section className="py-20 bg-background-secondary">
          <div className="container-custom max-w-5xl">
            <div className="space-y-4">
              {docSections.map((section, index) => {
                const Icon = section.icon
                const isExpanded = expandedSection === section.id
                const panelId = `${section.id}-panel`

                return (
                  <m.div
                    key={section.id}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.05 }}
                    className="border-2 border-dashed border-border"
                  >
                    {/* Section Header */}
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full p-6 flex items-center justify-between hover:bg-background-secondary transition-colors"
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="w-6 h-6 text-accent-primary flex-shrink-0" />
                        <div className="text-left">
                          <h2 className="font-mono text-xl md:text-2xl font-bold">
                            {section.title}
                          </h2>
                          <p className="text-text-secondary text-sm mt-1">{section.description}</p>
                        </div>
                      </div>
                      <div className="text-accent-primary">
                        {isExpanded ? (
                          <FaChevronDown className="w-5 h-5" />
                        ) : (
                          <FaChevronRight className="w-5 h-5" />
                        )}
                      </div>
                    </button>

                    {/* Section Content: always in the HTML, hidden with a class when collapsed */}
                    <div
                      id={panelId}
                      className={
                        isExpanded ? 'p-6 pt-0 border-t-2 border-dashed border-border' : 'hidden'
                      }
                    >
                      {section.content}
                    </div>
                  </m.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="py-20">
          <div className="container-custom">
            <m.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-4xl mx-auto"
            >
              <h2 className="font-mono text-3xl md:text-4xl font-bold mb-12 text-center">
                ADDITIONAL RESOURCES
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card
                  icon={FaChartLine}
                  title="Troubleshooting"
                  description="Fixes for SmartScreen warnings, a GUI that won't start and results that won't save"
                >
                  <Link
                    href="/help/"
                    className="inline-block mt-4 text-accent-primary hover:text-accent-tertiary font-mono text-sm underline"
                  >
                    Troubleshooting →
                  </Link>
                </Card>
                <Card
                  icon={FaTerminal}
                  title="Release notes"
                  description="What shipped in each release and what is still unvalidated"
                >
                  <Link
                    href="/changelog/"
                    className="inline-block mt-4 text-accent-primary hover:text-accent-tertiary font-mono text-sm underline"
                  >
                    Release notes →
                  </Link>
                </Card>
              </div>
            </m.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
