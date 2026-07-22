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
          if (window.VLibras) new window.VLibras.Widget('https://vlibras.gov.br/app')
        }}
      />
    </>
  )
}
