import { FAQ_CATEGORIES, faqData } from '@/lib/faq'
import { accuracyParagraph, definition, freeAnswer } from '@/lib/release'
import { getFAQSchema } from '@/lib/structuredData'

interface SchemaQuestion {
  name: string
  acceptedAnswer: { text: string }
}

describe('FAQ data', () => {
  it('puts every visible question and answer in the FAQPage markup, unchanged', () => {
    const entities = getFAQSchema(faqData).mainEntity as SchemaQuestion[]
    expect(entities).toHaveLength(faqData.length)
    entities.forEach((entity, i) => {
      expect(entity.name).toBe(faqData[i].question)
      expect(entity.acceptedAnswer.text).toBe(faqData[i].answer)
    })
  })

  it('gives each answer a unique anchor and a known section', () => {
    const ids = faqData.map((faq) => faq.id)
    expect(new Set(ids).size).toBe(ids.length)
    ids.forEach((id) => expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/))
    faqData.forEach((faq) =>
      expect(FAQ_CATEGORIES).toContain(faq.category as (typeof FAQ_CATEGORIES)[number])
    )
  })

  it('uses the fixed texts word for word', () => {
    const answer = (id: string) => faqData.find((faq) => faq.id === id)?.answer
    expect(answer('what-is-piston')).toBe(definition)
    expect(answer('is-it-free')).toBe(freeAnswer)
    expect(answer('accuracy')).toBe(accuracyParagraph)
  })
})
