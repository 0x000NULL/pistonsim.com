import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import facts from '@/lib/accuracy.generated.json'
import { accuracyCsvUrl } from '@/lib/release'
import { getAccuracyDatasetSchema } from '@/lib/structuredData'

// The CSV is written by scripts/accuracy-csv.mjs; rerun it whenever the JSON is regenerated.
describe('accuracy CSV', () => {
  const lines = readFileSync(join(process.cwd(), 'public', accuracyCsvUrl), 'utf8')
    .trimEnd()
    .split('\n')
    .map((line) => line.split(','))

  it('holds every row of lib/accuracy.generated.json, unchanged', () => {
    expect(lines[0]).toEqual([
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
    ])
    expect(lines.slice(1)).toEqual(
      facts.perEngine.map((e) =>
        [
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
        ].map(String)
      )
    )
  })

  it('is the file the Dataset markup distributes', () => {
    const dataset = getAccuracyDatasetSchema()
    expect(dataset.distribution).toMatchObject({
      contentUrl: `https://pistonsim.com${accuracyCsvUrl}`,
    })
    expect(dataset.license).toBe('https://creativecommons.org/licenses/by/4.0/')
  })
})
