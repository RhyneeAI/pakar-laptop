/**
 * Certainty Factor inference engine.
 *
 * Pure functions only: no Vue or browser dependencies, so the engine
 * can be unit tested in isolation.
 */

import {
  damages as defaultDamages,
  rules as defaultRules,
  interpretations as defaultInterpretations,
} from '@/data/knowledgeBase'

/** Decimal places used to remove floating point noise. */
const PRECISION = 10

/**
 * Round a number to remove floating point noise (e.g. 0.1 + 0.2).
 * @param {number} value
 * @returns {number}
 */
export function round(value, digits = PRECISION) {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

/**
 * Expert certainty factor of a rule: CF = MB - MD.
 * @param {{ mb: number, md: number }} rule
 * @returns {number}
 */
export function ruleCf(rule) {
  return round(rule.mb - rule.md)
}

/**
 * Combine two certainty factors.
 * @param {number} cf1
 * @param {number} cf2
 * @returns {number}
 */
export function combineCf(cf1, cf2) {
  let result
  if (cf1 >= 0 && cf2 >= 0) {
    result = cf1 + cf2 * (1 - cf1)
  } else if (cf1 < 0 && cf2 < 0) {
    result = cf1 + cf2 * (1 + cf1)
  } else {
    result = (cf1 + cf2) / (1 - Math.min(Math.abs(cf1), Math.abs(cf2)))
  }
  return round(result)
}

/**
 * Map a CF value to a human readable interpretation label.
 * @param {number} cf
 * @param {{ min: number, label: string }[]} [interpretations]
 * @returns {string}
 */
export function interpretCf(cf, interpretations = defaultInterpretations) {
  const match = interpretations.find((item) => cf >= item.min)
  return match ? match.label : interpretations[interpretations.length - 1].label
}

/**
 * @typedef {Object} CalculationStep
 * @property {string} symptomCode
 * @property {number} cf - Expert CF of the rule.
 * @property {number} combinedCf - Running combined CF after this step.
 */

/**
 * @typedef {Object} DiagnosisResult
 * @property {import('@/data/knowledgeBase').Damage} damage
 * @property {number} cf
 * @property {number} percentage
 * @property {string} interpretation
 * @property {CalculationStep[]} steps
 */

/**
 * Run the diagnosis for the selected symptoms.
 * Results with CF <= 0 are discarded; the rest are sorted by CF descending.
 *
 * @param {string[]} selectedSymptomCodes
 * @param {{ damages?: Array, rules?: Array }} [knowledgeBase]
 * @returns {DiagnosisResult[]}
 */
export function diagnose(
  selectedSymptomCodes,
  { damages = defaultDamages, rules = defaultRules } = {},
) {
  const selected = new Set(selectedSymptomCodes)

  return damages
    .map((damage) => {
      const matchedRules = rules
        .filter((rule) => rule.damageCode === damage.code && selected.has(rule.symptomCode))
        .sort((a, b) => a.symptomCode.localeCompare(b.symptomCode))

      const steps = []
      let combined = null
      for (const rule of matchedRules) {
        const cf = ruleCf(rule)
        combined = combined === null ? cf : combineCf(combined, cf)
        steps.push({ symptomCode: rule.symptomCode, cf, combinedCf: combined })
      }

      const cf = combined ?? 0
      return {
        damage,
        cf,
        percentage: round(cf * 100, 2),
        interpretation: interpretCf(cf),
        steps,
      }
    })
    .filter((result) => result.cf > 0)
    .sort((a, b) => b.cf - a.cf)
}
