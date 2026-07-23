'use client'

import Script from 'next/script'

declare global {
  interface Window {
    VLibras?: { Widget: new (url: string) => unknown }
  }
}

/**
 * Widget oficial VLibras (gov.br): traduz o conteúdo da página para a
 * Língua Brasileira de Sinais. Gratuito e mantido pelo governo federal.
 * Para remover, basta tirar <VLibras /> do app/layout.tsx.
 */
export function VLibras() {
  return (
    <>
      <div {...{ vw: '' }} className="enabled">
        <div {...{ 'vw-access-button': '' }} className="active" />
        <div {...{ 'vw-plugin-wrapper': '' }}>
          <div className="vw-plugin-top-wrapper" />
        </div>
      </div>
      <Script
        src="https://vlibras.gov.br/app/vlibras-plugin.js"
        strategy="lazyOnload"
        onLoad={() => {
          if (!window.VLibras) return
          new window.VLibras.Widget('https://vlibras.gov.br/app')
          // O plugin monta o widget inteiro dentro de um handler que ele
          // registra em `window.onload`. Como o script é carregado depois do
          // load da página (lazyOnload), esse evento já passou e o widget
          // nunca seria construído — daí o disparo manual.
          if (document.readyState === 'complete') window.dispatchEvent(new Event('load'))
        }}
      />
    </>
  )
}
