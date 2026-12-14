import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import App from '../App.vue'
import router from '../router'
import { damages, rules, symptoms } from '@/data/knowledgeBase'

describe('App', () => {
  it('mounts and renders home page with knowledge base overview and explorer', async () => {
    await router.push('/')
    await router.isReady()

    const wrapper = mount(App, {
      global: {
        plugins: [createPinia(), router],
      },
    })

    const text = wrapper.text()
    expect(text).toContain('Diagnosis')
    expect(text).toContain('Mulai Diagnosis')
    expect(text).toContain(String(damages.length))
    expect(text).toContain(String(symptoms.length))
    expect(text).toContain(String(rules.length))
    expect(text).toContain('Kerusakan RAM')
    expect(text).toContain('Kerusakan Sistem Operasi')
    expect(text).toContain('86%')

    // Interactive component explorer button K05 switches details to LCD
    const k05Button = wrapper.findAll('button').find((b) => b.text().trim() === 'K05')
    expect(k05Button).toBeTruthy()
    await k05Button.trigger('click')
    expect(wrapper.text()).toContain('Panel LCD, backlight, atau kabel fleksibel layar bermasalah.')

    // Mobile menu toggle button opens and closes navigation
    const menuButton = wrapper.find('button[aria-controls="primary-navigation"]')
    expect(menuButton.attributes('aria-expanded')).toBe('false')
    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('true')
    await menuButton.trigger('click')
    expect(menuButton.attributes('aria-expanded')).toBe('false')
  })
})
