import { kW, Nm } from '@/lib/units'

describe('metric equivalents', () => {
  it('convert mechanical hp to kW and lb-ft to N·m, rounded to whole units', () => {
    expect(kW(430)).toBe(321)
    expect(kW(1)).toBe(1)
    expect(Nm(425)).toBe(576)
    expect(Nm(100)).toBe(136)
  })
})
