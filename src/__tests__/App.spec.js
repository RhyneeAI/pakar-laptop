import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import router from '../router'
import { damages, rules, symptoms } from '@/data/knowledgeBase'

describe('App', () => {
  it('mounts and renders home page with knowledge base overview', async () => {
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [createPinia(), router],
      },
    })

    const text = wrapper.text()
    expect(text).toContain('Sistem Pakar Diagnosis Kerusakan Laptop')
    expect(text).toContain('Mulai Diagnosis')
    expect(text).toContain(String(damages.length))
    expect(text).toContain(String(symptoms.length))
    expect(text).toContain(String(rules.length))
    expect(text).toContain('Kerusakan RAM')
    expect(text).toContain('Kerusakan Sistem Operasi')
  })
})
