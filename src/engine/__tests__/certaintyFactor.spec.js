import { describe, it, expect } from 'vitest'
import { combineCf, diagnose, interpretCf, ruleCf } from '../certaintyFactor'
import { damages, rules, symptoms } from '@/data/knowledgeBase'

describe('ruleCf', () => {
  it('returns MB - MD', () => {
    expect(ruleCf({ mb: 0.8, md: 0.1 })).toBe(0.7)
    expect(ruleCf({ mb: 1, md: 0 })).toBe(1)
  })
})

describe('combineCf', () => {
  it('combines two positive values', () => {
    expect(combineCf(0.6, 0.4)).toBe(0.76)
  })

  it('combines two negative values', () => {
    expect(combineCf(-0.6, -0.4)).toBe(-0.76)
  })

  it('combines values with different signs', () => {
    expect(combineCf(0.6, -0.4)).toBeCloseTo(0.2 / 0.6, 10)
  })
})

describe('interpretCf', () => {
  it('maps CF to interpretation labels', () => {
    expect(interpretCf(0.86)).toBe('Sangat yakin')
    expect(interpretCf(0.76)).toBe('Yakin')
    expect(interpretCf(0.4)).toBe('Cukup yakin')
    expect(interpretCf(0.3)).toBe('Kurang yakin')
    expect(interpretCf(0.1)).toBe('Tidak yakin')
  })
})

describe('diagnose', () => {
  it('returns an empty list when no symptom is selected', () => {
    expect(diagnose([])).toEqual([])
  })

  it('matches the worked example in docs/KNOWLEDGE_BASE.md', () => {
    const results = diagnose(['G04', 'G05', 'G20'])
    const summary = results.map((r) => [r.damage.code, r.cf, r.percentage])

    expect(summary).toEqual([
      ['K06', 0.86, 86],
      ['K01', 0.76, 76],
      ['K07', 0.4, 40],
      ['K02', 0.3, 30],
    ])
  })

  it('records calculation steps in symptom code order', () => {
    const [cooling] = diagnose(['G20', 'G05'])
    expect(cooling.steps).toEqual([
      { symptomCode: 'G05', cf: 0.3, combinedCf: 0.3 },
      { symptomCode: 'G20', cf: 0.8, combinedCf: 0.86 },
    ])
  })
})

describe('knowledge base integrity', () => {
  const damageCodes = new Set(damages.map((d) => d.code))
  const symptomCodes = new Set(symptoms.map((s) => s.code))

  it('has 7 damages, 24 symptoms, and 32 rules', () => {
    expect(damages).toHaveLength(7)
    expect(symptoms).toHaveLength(24)
    expect(rules).toHaveLength(32)
  })

  it('only references existing damages and symptoms', () => {
    for (const rule of rules) {
      expect(damageCodes.has(rule.damageCode)).toBe(true)
      expect(symptomCodes.has(rule.symptomCode)).toBe(true)
    }
  })

  it('uses every symptom in at least one rule', () => {
    const used = new Set(rules.map((r) => r.symptomCode))
    expect(used).toEqual(symptomCodes)
  })

  it('keeps MB and MD within 0..1', () => {
    for (const rule of rules) {
      expect(rule.mb).toBeGreaterThanOrEqual(0)
      expect(rule.mb).toBeLessThanOrEqual(1)
      expect(rule.md).toBeGreaterThanOrEqual(0)
      expect(rule.md).toBeLessThanOrEqual(1)
    }
  })
})
