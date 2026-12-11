export type MessageBlock =
  | { type: 'paragraph' | 'heading'; text: string }
  | { type: 'bullets' | 'ordered'; items: string[] }
  | { type: 'divider' }

/**
 * Divide o texto do assistente em blocos (sem biblioteca de markdown).
 * Cobre o que a IA costuma usar: títulos, listas, separadores e parágrafos.
 */
export function parseMessage(text: string): MessageBlock[] {
  const blocks: MessageBlock[] = []
  let continuing = false // a linha anterior pode ser continuada?

  const addItem = (type: 'bullets' | 'ordered', item: string) => {
    const last = blocks.at(-1)
    if (continuing && last?.type === type) last.items.push(item)
    else blocks.push({ type, items: [item] })
    continuing = true
  }

  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) {
      continuing = false
      continue
    }
    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) {
      blocks.push({ type: 'divider' })
      continuing = false
      continue
    }
    const heading = line.match(/^#{1,6}\s+(.*)$/)
    if (heading) {
      blocks.push({ type: 'heading', text: heading[1] })
      continuing = false
      continue
    }
    const bullet = line.match(/^[-*•]\s+(.*)$/)
    if (bullet) {
      addItem('bullets', bullet[1])
      continue
    }
    const ordered = line.match(/^\d+[.)]\s+(.*)$/)
    if (ordered) {
      addItem('ordered', ordered[1])
      continue
    }
    const last = blocks.at(-1)
    if (continuing && last?.type === 'paragraph') last.text += ` ${line}`
    else blocks.push({ type: 'paragraph', text: line })
    continuing = true
  }
  return blocks
}
