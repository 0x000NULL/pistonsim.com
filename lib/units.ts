/** Metric equivalents of the hp and lb-ft figures the references publish, rounded to whole units */

const KW_PER_HP = 0.745699872 // mechanical horsepower
const NM_PER_LBFT = 1.3558179483

export const kW = (hp: number): number => Math.round(hp * KW_PER_HP)
export const Nm = (lbft: number): number => Math.round(lbft * NM_PER_LBFT)
