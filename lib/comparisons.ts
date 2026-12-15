/**
 * Sources for the competitor facts on /vs/ and its child pages. Every fact about another
 * product cites one of these pages, and each was read on CHECKED. When you change CHECKED,
 * re-read every source and update the facts and prices that cite it.
 */
export const CHECKED = '2026-12-14'

/** The month the comparison was last reviewed, shown in the /vs/ heading */
export const CHECKED_MONTH = 'December 2026'

export const SOURCES = {
  esReadme: {
    title: 'Engine Simulator README, AngeTheGreat (GitHub)',
    url: 'https://github.com/ange-yaghi/engine-sim',
  },
  esLicense: {
    title: 'Engine Simulator LICENSE, AngeTheGreat (GitHub)',
    url: 'https://github.com/ange-yaghi/engine-sim/blob/master/LICENSE',
  },
  esEngines: {
    title: 'Engine Simulator bundled engine scripts (GitHub)',
    url: 'https://github.com/ange-yaghi/engine-sim/tree/master/assets/engines',
  },
  ceReadme: {
    title: 'Engine Simulator Community Edition README (GitHub)',
    url: 'https://github.com/Engine-Simulator/engine-sim-community-edition',
  },
  esSteam: {
    title: 'Engine Simulator on Steam',
    url: 'https://store.steampowered.com/app/2381500/Engine_Simulator/',
  },
  msHome: {
    title: 'Motion Software home page',
    url: 'https://www.motionsoftware.com/',
  },
  dynoSim6: {
    title: 'DynoSim6, Motion Software',
    url: 'https://www.motionsoftware.com/dynosim6.htm',
  },
  dynomation6: {
    title: 'Dynomation-6, Motion Software',
    url: 'https://www.motionsoftware.com/Dynomation6.htm',
  },
  msPrices: {
    title: 'Motion Software purchase page',
    url: 'https://www.motionsoftware.com/purchasejac.htm',
  },
  eap: {
    title: 'Engine Analyzer Pro, Performance Trends',
    url: 'https://www.performancetrends.com/Engine-Analyzer-Pro.htm',
  },
  gtPower: {
    title: 'GT-POWER, Gamma Technologies',
    url: 'https://www.gtisoft.com/products/gt-power/',
  },
  gtEngine: {
    title: 'Engine Performance & Combustion, Gamma Technologies',
    url: 'https://www.gtisoft.com/solution/engine-performance-combustion/',
  },
  gtPlatforms: {
    title: 'GT-SUITE supported platforms, Gamma Technologies',
    url: 'https://www.gtisoft.com/downloads/general-downloads/#supportedplatforms',
  },
  gtXrt: {
    title: 'GT-POWER-xRT, Gamma Technologies',
    url: 'https://www.gtisoft.com/products/gt-power-xrt/',
  },
  wave: {
    title: 'WAVE, Realis Simulation',
    url: 'https://www.realis-simulation.com/products/wave/',
  },
  realis: {
    title: 'Our company, Realis Simulation',
    url: 'https://www.realis-simulation.com/about-us/our-company/',
  },
  vectis: {
    title: 'VECTIS, Realis Simulation',
    url: 'https://www.realis-simulation.com/products/vectis/',
  },
  converge: {
    title: 'Internal combustion engines, CONVERGE CFD (Convergent Science)',
    url: 'https://convergecfd.com/applications/internal-combustion-engines',
  },
  lotus: {
    title: 'Downloads / Engineering Software, Lotus Engineering',
    url: 'https://www.lotusengineering.com/downloads/',
  },
  automation: {
    title: 'Automation: The Car Company Tycoon Game on Steam',
    url: 'https://store.steampowered.com/app/293760/',
  },
  omni: {
    title: 'Horsepower Calculator, Omni Calculator',
    url: 'https://www.omnicalculator.com/everyday-life/horsepower',
  },
  inch: {
    title: 'Engine & Transmission Calculators, Inch Calculator',
    url: 'https://www.inchcalculator.com/engine-transmission-calculators/',
  },
} as const satisfies Record<string, { title: string; url: string }>

export type SourceId = keyof typeof SOURCES
