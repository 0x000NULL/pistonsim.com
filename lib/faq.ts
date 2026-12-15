import { FAQItem } from './types'
import { PUBLISHER, accuracy, accuracyParagraph, definition, freeAnswer, release } from './release'

/** Section headings on /faq/, in page order */
export const FAQ_CATEGORIES = [
  'Getting PISTON',
  'What it does',
  'Accuracy',
  'Licence and price',
  'Alternatives',
] as const

const { engines, parts, fuels, dieselEngines } = release.contents

/** Future pricing (owner decision: not decided); shared by /faq/ and /pricing/ */
export const futurePriceAnswer = `That isn't decided. Release ${release.version} is free for any use under its licence. Any paid edition would be announced in the release notes, and the terms shipped with a release apply to that release.`

/**
 * The /faq/ answers. The page and its FAQPage markup both read this array, so the
 * markup always matches the visible text. Every fact comes from the release package.
 */
export const faqData: FAQItem[] = [
  {
    id: 'what-is-piston',
    category: 'Getting PISTON',
    question: 'What is PISTON?',
    answer: definition,
  },
  {
    id: 'platforms',
    category: 'Getting PISTON',
    question: 'Does PISTON run on Mac, Linux, a Chromebook, a phone or in a browser?',
    answer:
      'No. PISTON is a 64-bit Windows desktop app, and there is no macOS, Linux, ChromeOS, Android, iPhone or web version. You need a 64-bit Windows PC with an x86-64-v2 CPU (SSE4.2 and POPCNT). The GUI needs OpenGL 3.3, and the command-line tool needs no GPU.',
    link: { href: '/download/#system-requirements', label: 'System requirements' },
  },
  {
    id: 'online-version',
    category: 'Getting PISTON',
    question: 'Is there an online version I can try?',
    answer:
      'No. The animation on the homepage only illustrates the four-stroke cycle; it is not the simulator. To run PISTON, download it for Windows.',
    link: { href: '/download/', label: 'Download for Windows (free)' },
  },
  {
    id: 'safe-download',
    category: 'Getting PISTON',
    question: 'Is PISTON safe to download? Why does Windows warn me?',
    answer:
      'PISTON makes no network connections and sends no data. It isn\'t code-signed yet, so Windows SmartScreen shows "Windows protected your PC" (choose More info, then Run anyway), and the installer\'s permission prompt shows "Unknown publisher". On PCs with Smart App Control turned on, Windows blocks unsigned apps with no override, so PISTON can\'t run there while it is unsigned. Download it only from pistonsim.com and check the SHA-256 checksum on the download page. If your browser or antivirus says the file is dangerous, don\'t open it; email support@pistonsim.com with the exact message.',
    link: { href: '/download/', label: 'Download page and checksums' },
  },
  {
    id: 'first-simulation',
    category: 'Getting PISTON',
    question: 'How do I run a first simulation from the command line?',
    answer: [
      'From the PISTON folder, run:',
      'bin\\piston.exe validate -c data\\engines\\ford_coyote_50.json',
      'bin\\piston.exe simulate -c data\\engines\\ford_coyote_50.json -o coyote.csv',
      'bin\\piston.exe report -c data\\engines\\ford_coyote_50.json -o coyote.html',
      'The last command writes a one-page HTML report. bin\\piston.exe --help lists every command.',
    ].join('\n'),
  },
  {
    id: 'who-makes-piston',
    category: 'Getting PISTON',
    question: 'Who makes PISTON?',
    answer: `PISTON is built by Ethan Aldrich and published by ${PUBLISHER} Contact: support@pistonsim.com.`,
  },
  {
    id: 'report-a-bug',
    category: 'Getting PISTON',
    question: 'How do I report a bug?',
    answer:
      'Email support@pistonsim.com with the version (the output of piston.exe version), what you ran and what happened, or open an issue at github.com/pistonsim/piston/issues.',
    link: {
      href: 'https://github.com/pistonsim/piston/issues/new?template=bug_report.md',
      label: 'Open a bug report on GitHub',
    },
  },
  {
    id: 'engines-and-parts',
    category: 'What it does',
    question: 'Which engines and parts are included?',
    answer: `The download bundles ${engines} engine configurations, from the GM LS3 and Ford Coyote V8s to Honda, Toyota, Nissan, BMW, Subaru and Mazda engines; ${dieselEngines} of them are diesels. It also includes a ${parts}-part catalogue (blocks, heads, pistons, rods, cranks, cams, turbochargers, superchargers, intakes) and ${fuels} fuels, from 87-octane pump gasoline to E85 and methanol. The parts data is alpha and is still being audited.`,
    link: {
      href: '/docs/accuracy/#engines',
      label: `The ${accuracy.engines} engines in the accuracy table, one by one`,
    },
  },
  {
    id: 'forced-induction',
    category: 'What it does',
    question: 'Does PISTON model turbochargers and superchargers?',
    answer: `Partly. Release ${release.version} includes turbocharger and supercharger models with compressor maps, but boosted results are not yet validated. Three of the ${accuracy.engines} engines in the accuracy table are boosted: the LT4, 2JZ-GTE and RB26DETT.`,
  },
  {
    id: 'diesel-rotary',
    category: 'What it does',
    question: 'Can PISTON simulate diesel or rotary engines?',
    answer:
      'Diesel partly, rotary no. Basic compression-ignition (diesel) configurations are included, but diesel results are not validated. Rotary (Wankel) engines are not supported.',
  },
  {
    id: 'gui',
    category: 'What it does',
    question: 'Does PISTON have a graphical interface?',
    answer:
      'Yes. The download includes a Windows GUI (piston-gui.exe) with configuration, results, live dashboard, parts, comparison and settings panels, and a command-line tool (piston.exe). The GUI is alpha: it works but is unvalidated and incomplete.',
  },
  {
    id: 'data-stored',
    category: 'What it does',
    question: 'Is my data stored in the cloud?',
    answer:
      'No. PISTON runs on your PC and uploads nothing. Your engine configurations and results stay where you save them, and settings stay in %APPDATA%\\PISTON.',
  },
  {
    id: 'accuracy',
    category: 'Accuracy',
    question: 'How accurate is PISTON?',
    answer: accuracyParagraph,
    link: { href: '/docs/accuracy/', label: 'Every engine, the method and the data' },
  },
  {
    id: 'trust-numbers',
    category: 'Accuracy',
    question: "Can I trust PISTON's numbers for a real build?",
    answer:
      'Use PISTON to compare builds and understand trends, not instead of a dyno. Confirm the numbers that matter on a real dynamometer.',
    link: { href: '/docs/accuracy/#known-misses', label: 'Where PISTON misses most' },
  },
  {
    id: 'is-it-free',
    category: 'Licence and price',
    question: 'Is PISTON free?',
    answer: freeAnswer,
    link: { href: '/license/', label: 'Read the licence' },
  },
  {
    id: 'is-it-open-source',
    category: 'Licence and price',
    question: 'Is PISTON open source?',
    answer:
      "No. PISTON's source code is proprietary. The Windows release is free to use, including commercially, but the licence does not allow redistributing, modifying or reverse engineering it.",
  },
  {
    id: 'future-price',
    category: 'Licence and price',
    question: 'What will PISTON cost later?',
    answer: futurePriceAnswer,
    link: { href: '/changelog/', label: 'Release notes' },
  },
  {
    id: 'vs-engine-simulator',
    category: 'Alternatives',
    question: 'How does PISTON compare with Engine Simulator by AngeTheGreat?',
    answer: `They do different jobs. Engine Simulator is a free Windows program focused on real-time engine sound and feel, and its README says it is not a scientific tool. PISTON predicts power and torque from physics and publishes its error against ${accuracy.engines} engines. It makes no engine sound.`,
    link: {
      href: '/vs/engine-simulator-angethegreat/',
      label: 'PISTON vs Engine Simulator, side by side',
    },
  },
  {
    id: 'alternatives',
    category: 'Alternatives',
    question: 'What are the alternatives to PISTON?',
    answer:
      'For engine sound, Engine Simulator by AngeTheGreat (free). For paid Windows dyno simulators with longer track records, DynoSim6 and Dynomation6 from Motion Software, or Engine Analyzer Pro from Performance Trends. For gas-dynamics work such as intake and exhaust tuning, engineers use 1-D codes like GT-POWER or WAVE (from Realis Simulation, formerly Ricardo Software), which are priced on request. Prices change; see the comparison for sources and dates.',
    link: { href: '/vs/', label: 'Compare PISTON with other tools' },
  },
  {
    id: 'gt-power-wave',
    category: 'Alternatives',
    question: 'When do I need GT-POWER or WAVE instead?',
    answer:
      "When intake or exhaust wave tuning, runner lengths, acoustics or emissions matter. PISTON does not simulate gas exchange (no valve flow, blowdown or ram effects), so it can't tune runners or headers.",
  },
  {
    id: 'name',
    category: 'Alternatives',
    question: 'Is PISTON related to other things called Piston?',
    answer:
      'No. PISTON (pistonsim.com) is a physics-based engine simulator and virtual dyno for 64-bit Windows. It is not affiliated with other software called Piston, such as mobile or browser engine-building games, puzzle games, synthesizers, the Piston game engine for Rust or the Piston code-execution API.',
  },
]
