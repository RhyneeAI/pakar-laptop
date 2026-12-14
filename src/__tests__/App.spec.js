import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import router from '../router'
import { damages, rules, symptoms } from '@/data/knowledgeBase'

async function mountAppAt(path) {
  localStorage.clear()
  await router.push(path)
  await router.isReady()
  const pinia = createPinia()
  const wrapper = mount(App, {
    global: {
      plugins: [pinia, router],
    },
  })
  await flushPromises()
  return wrapper
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('mounts and renders home page with knowledge base overview and explorer', async () => {
    const wrapper = await mountAppAt('/')

    const text = wrapper.text()
    expect(text).toContain('Diagnosis')
    expect(text).toContain('Mulai Diagnosis')
    expect(text).toContain(String(damages.length))
    expect(text).toContain(String(symptoms.length))
    expect(text).toContain(String(rules.length))
    expect(text).toContain('Kerusakan RAM')
    expect(text).toContain('Kerusakan Sistem Operasi')
    expect(text).toContain('86%')

    const k05Button = wrapper.findAll('button').find((b) => b.text().trim() === 'K05')
    expect(k05Button).toBeTruthy()
    await k05Button.trigger('click')
    expect(wrapper.text()).toContain('Panel LCD, backlight, atau kabel fleksibel layar bermasalah.')

    const menuButton = wrapper.find('button[aria-controls="primary-navigation"]')
    expect(menuButton.attributes('aria-expanded')).toBe('false')
    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('true')
    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('false')
  })

  it('validates empty diagnosis, computes result for G04+G05+G20, and saves history', async () => {
    const wrapper = await mountAppAt('/diagnosis')

    expect(wrapper.findAll('input[type="checkbox"]')).toHaveLength(symptoms.length)

    const submitBtn = wrapper.findAll('button').find((b) => b.text().includes('Proses Diagnosis'))
    await submitBtn.trigger('click')
    expect(wrapper.text()).toContain('Pilih minimal 1 gejala sebelum memproses diagnosis.')

    for (const code of ['G04', 'G05', 'G20']) {
      await wrapper.find(`#symptom-${code}`).setValue(true)
    }
    await submitBtn.trigger('click')
    await vi.waitFor(() => {
      expect(router.currentRoute.value.name).toBe('result')
    })
    await flushPromises()
    expect(wrapper.text()).toContain('Kerusakan Sistem Pendingin')
    expect(wrapper.text()).toContain('86%')
    expect(wrapper.text()).toContain('Rincian Perhitungan Certainty Factor')

    await router.push('/history')
    await flushPromises()
    expect(wrapper.text()).toContain('Kerusakan Sistem Pendingin (K06)')
    expect(wrapper.text()).toContain('3 gejala')

    const openDetailBtn = wrapper
      .findAll('button')
      .find((b) => b.text().includes('Buka Detail Hasil'))
    await openDetailBtn.trigger('click')
    await vi.waitFor(() => {
      expect(router.currentRoute.value.name).toBe('result')
    })
    await flushPromises()
    expect(wrapper.text()).toContain('Kerusakan Sistem Pendingin')
    expect(wrapper.text()).toContain('86%')
  })

  it('renders KnowledgeBaseView tabs and AboutView', async () => {
    const wrapper = await mountAppAt('/knowledge-base')
    expect(wrapper.text()).toContain('Kerusakan RAM')

    const rulesTab = wrapper.findAll('[role="tab"]').find((b) => b.text().includes('Aturan'))
    await rulesTab.trigger('click')
    expect(wrapper.text()).toContain('CF Pakar')
    expect(wrapper.text()).toContain('Skala Interpretasi Nilai Certainty Factor')

    await router.push('/about')
    await flushPromises()
    expect(wrapper.text()).toContain('Rumus Metode Certainty Factor')
    expect(wrapper.text()).toContain('Luhung Lugina')
    expect(wrapper.text()).toContain('Universitas Suryakancana')
  })
})
