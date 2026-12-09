import { useEffect, useId, useRef } from 'react'

type MermaidDiagramProps = {
  definition: string
}

export function MermaidDiagram({ definition }: MermaidDiagramProps) {
  const container = useRef<HTMLDivElement>(null)
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, '')}`

  useEffect(() => {
    let cancelled = false
    import('mermaid').then(async ({ default: mermaid }) => {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'base',
        fontFamily: 'Roboto Mono, monospace',
        themeVariables: {
          background: '#000000',
          primaryColor: '#0d0e0f',
          primaryBorderColor: '#29df2c',
          primaryTextColor: '#ffffff',
          lineColor: '#29df2c',
          textColor: '#dbdbdb',
          fontSize: '22px',
          actorBkg: '#0d0e0f',
          actorBorder: '#29df2c',
          actorTextColor: '#ffffff',
          actorLineColor: '#4a4a4a',
          signalColor: '#29df2c',
          signalTextColor: '#dbdbdb',
          noteBkgColor: '#1b1d1f',
          noteBorderColor: '#29df2c',
          noteTextColor: '#ffffff',
        },
      })
      const { svg } = await mermaid.render(id, definition)
      if (!cancelled && container.current) container.current.innerHTML = svg
    })
    return () => {
      cancelled = true
    }
  }, [definition, id])

  return <div className="mermaid-diagram" ref={container} />
}
