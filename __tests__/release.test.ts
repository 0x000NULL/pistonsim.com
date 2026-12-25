import { accuracyParagraph, definition, freeAnswer, PUBLISHER, release } from '@/lib/release'

// The three fixed texts must stay word for word as agreed; if a release changes a figure,
// update `release`/`accuracy` and these expectations together.
describe('fixed site texts', () => {
  it('builds the definition from the release', () => {
    expect(definition).toBe(
      'PISTON is a free, physics-based engine simulator and virtual dyno for 64-bit Windows. Describe an engine, run a simulated dyno pull, and get power and torque curves. It is an early alpha (v0.2.1, released 2026-12-24).'
    )
  })

  it('keeps the one "free" answer', () => {
    expect(freeAnswer).toBe(
      'PISTON is free. The end-user licence shipped with each release lets you install and run it on machines you control for any purpose, including commercial work, with no account and no payment. The source code is proprietary: the licence does not allow redistribution, modification or reverse engineering. Each release is governed by the licence text shipped inside it, and there is no paid tier today.'
    )
  })

  it('builds the accuracy paragraph from the accuracy figures', () => {
    expect(accuracyParagraph).toBe(
      "For release 0.2.1-alpha, PISTON's simulated peak power differs from the reference figure by 8.7% on average across 22 engines, and peak torque by 4.4%. Individual engines range from 21% under to 34% over. The comparison covers peak values at wide-open throttle only. Three references are the makers' own charts (GM for the LS3 and LT4, Honda for the K20A Type R) digitized from published images; the other 19 are manufacturer ratings or historical estimates. Curve shape and part throttle are not validated, and nothing is certified."
    )
  })

  it('names the publisher', () => {
    expect(PUBLISHER).toBe('Fimil, Inc.')
    expect(release.version).toBe('0.2.1-alpha')
  })
})
