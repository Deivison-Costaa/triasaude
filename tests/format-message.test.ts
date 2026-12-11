import { describe, expect, test } from 'vitest'
import { parseMessage } from '@/lib/format-message'

describe('formatação das respostas', () => {
  test('título com # vira título, sem mostrar o #', () => {
    expect(parseMessage('### Recomendação')).toEqual([{ type: 'heading', text: 'Recomendação' }])
  })
  test('linha --- vira separador', () => {
    expect(parseMessage('a\n\n---\n\nb')).toEqual([
      { type: 'paragraph', text: 'a' }, { type: 'divider' }, { type: 'paragraph', text: 'b' },
    ])
  })
  test('lista numerada', () => {
    expect(parseMessage('1. um\n2. dois')).toEqual([{ type: 'ordered', items: ['um', 'dois'] }])
  })
  test('lista com marcadores - * e •', () => {
    expect(parseMessage('- a\n* b\n• c')).toEqual([{ type: 'bullets', items: ['a', 'b', 'c'] }])
  })
  test('linhas seguidas são um parágrafo só; linha em branco separa', () => {
    expect(parseMessage('a\nb\n\nc')).toEqual([
      { type: 'paragraph', text: 'a b' }, { type: 'paragraph', text: 'c' },
    ])
  })
  test('lista logo após parágrafo', () => {
    expect(parseMessage('Faça:\n- x')).toEqual([
      { type: 'paragraph', text: 'Faça:' }, { type: 'bullets', items: ['x'] },
    ])
  })
})
