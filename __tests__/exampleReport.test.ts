/**
 * @jest-environment node
 */
import { readExampleReport } from '@/lib/exampleReport'
import { release } from '@/lib/release'

describe('example report', () => {
  const report = readExampleReport()

  it('comes from the current release', () => {
    expect(report.meta).toContain(`PISTON ${release.version} ·`)
    expect(report.engine).toBe('Ford Coyote 5.0')
  })

  it('reads every row of the curve, and the peaks match it', () => {
    const [header, ...rows] = report.curve
    expect(header).toEqual([
      'RPM',
      'Torque (N·m)',
      'Torque (lb-ft)',
      'Power (HP)',
      'AFR',
      'MAP (kPa)',
      'Exhaust temp (K)',
      'BSFC (g/kWh)',
    ])
    expect(rows).toHaveLength(23)
    const max = (col: number): number => Math.max(...rows.map((r) => parseFloat(r[col])))
    expect(report.peaks.map((p) => p.value)).toEqual([`${max(3)} HP`, `${max(2)} lb-ft`])
    expect(report.spec).toHaveLength(6)
  })

  it('gives the peaks in metric units', () => {
    expect(report.metric).toEqual({ kW: '331.2', nm: '534.8' })
  })

  it('fails loudly when the layout changes', () => {
    expect(() => readExampleReport('<html><body>not a report</body></html>')).toThrow()
  })
})
