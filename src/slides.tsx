import { Code, Slide } from '@revealjs/react'
import type { CSSProperties, ReactNode } from 'react'

type TitleSlideProps = {
  kicker: string
  title: ReactNode
  tagline: string
  notes?: string
}

export function TitleSlide({ kicker, title, tagline, notes }: TitleSlideProps) {
  return (
    <Slide className="slide-center title-slide" notes={notes}>
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="tagline">{tagline}</p>
    </Slide>
  )
}

type SectionSlideProps = {
  index: number
  title: ReactNode
  claim?: string
  notes?: string
}

export function SectionSlide({ index, title, claim, notes }: SectionSlideProps) {
  return (
    <Slide className="slide-center section-slide" notes={notes} transition="fade">
      <p className="section-index">{String(index).padStart(2, '0')}</p>
      <h2>{title}</h2>
      {claim ? <p className="section-claim">{claim}</p> : null}
    </Slide>
  )
}

type BulletSlideProps = {
  title: string
  bullets: ReactNode[]
  notes?: string
}

export function BulletSlide({ title, bullets, notes }: BulletSlideProps) {
  return (
    <Slide className="content-slide" notes={notes}>
      <h3>{title}</h3>
      <ul className="bullets">
        {bullets.map((bullet, position) => (
          <li key={position} style={{ '--i': position } as CSSProperties}>
            {bullet}
          </li>
        ))}
      </ul>
    </Slide>
  )
}

export type CodeSample = {
  label: string
  file: string
  language: string
  code: string
  highlight?: string
}

type CodeSlideProps = {
  title: string
  samples: CodeSample[]
  caption?: ReactNode
  notes?: string
}

export function CodeSlide({ title, samples, caption, notes }: CodeSlideProps) {
  return (
    <Slide className="code-slide" notes={notes}>
      <h3>{title}</h3>
      <div className={samples.length === 1 ? 'code-columns single' : 'code-columns'}>
        {samples.map((sample) => (
          <div className="code-panel" key={sample.file}>
            <p className="mark">
              <span className="lang">{sample.label}</span>
              <span className="file">{sample.file}</span>
            </p>
            <Code language={sample.language} lineNumbers={sample.highlight ?? false}>
              {sample.code}
            </Code>
          </div>
        ))}
      </div>
      {caption ? <p className="code-caption">{caption}</p> : null}
    </Slide>
  )
}

export type LoopStep = {
  name: string
  what: string
}

type LoopSlideProps = {
  title: string
  steps: LoopStep[]
  notes?: string
}

export function LoopSlide({ title, steps, notes }: LoopSlideProps) {
  return (
    <Slide className="slide-center" notes={notes}>
      <h3 style={{ fontSize: 60 }}>{title}</h3>
      <div className="loop">
        {steps.map((step, position) => (
          <div className="loop-step" key={step.name} style={{ '--i': position } as CSSProperties}>
            <span className="step-no">{String(position + 1).padStart(2, '0')}</span>
            <span className="step-name">{step.name}</span>
            <span className="step-what">{step.what}</span>
          </div>
        ))}
      </div>
    </Slide>
  )
}

type DocSlideProps = {
  title: string
  source: string
  children: ReactNode
  notes?: string
}

export function DocSlide({ title, source, children, notes }: DocSlideProps) {
  return (
    <Slide className="doc-slide" notes={notes}>
      <h3>{title}</h3>
      <div className="doc">
        <p className="doc-source">{source}</p>
        <div className="doc-body">{children}</div>
      </div>
    </Slide>
  )
}

export type Shot = {
  label: string
  src: string
  alt: string
}

type EvidenceSlideProps = {
  title: string
  shots: Shot[]
  caption: ReactNode
  notes?: string
}

export function EvidenceSlide({ title, shots, caption, notes }: EvidenceSlideProps) {
  return (
    <Slide className="evidence-slide" notes={notes}>
      <h3>{title}</h3>
      <div className="shots">
        {shots.map((shot) => (
          <figure className="shot" key={shot.src}>
            <figcaption className="mark">
              <span className="lang">{shot.label}</span>
            </figcaption>
            <img src={shot.src} alt={shot.alt} />
          </figure>
        ))}
      </div>
      <p className="code-caption">{caption}</p>
    </Slide>
  )
}

export type ToolRow =
  | { area: string; typescript: string; java: string }
  | { area: string; shared: string }

type ToolMapSlideProps = {
  title: string
  rows: ToolRow[]
  notes?: string
}

export function ToolMapSlide({ title, rows, notes }: ToolMapSlideProps) {
  return (
    <Slide className="doc-slide" notes={notes}>
      <h3>{title}</h3>
      <table className="tool-map">
        <thead>
          <tr>
            <th>Oblast</th>
            <th>JS / TS</th>
            <th>Java</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.area}>
              <td>{row.area}</td>
              {'shared' in row ? (
                <td colSpan={2} className="tool-map-shared">{row.shared}</td>
              ) : (
                <>
                  <td>{row.typescript}</td>
                  <td>{row.java}</td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Slide>
  )
}

export type CompareSide = {
  stack: string
  tool: string
  points: ReactNode[]
}

type CompareSlideProps = {
  title: string
  left: CompareSide
  right: CompareSide
  caption?: ReactNode
  notes?: string
}

export function CompareSlide({ title, left, right, caption, notes }: CompareSlideProps) {
  return (
    <Slide className="compare-slide" notes={notes}>
      <h3>{title}</h3>
      <div className="compare-columns">
        {[left, right].map((side, column) => (
          <div className="compare-side" key={side.stack}>
            <p className="compare-stack">{side.stack}</p>
            <p className="compare-tool">{side.tool}</p>
            <ul className="bullets">
              {side.points.map((point, position) => (
                <li key={position} style={{ '--i': column * side.points.length + position } as CSSProperties}>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {caption ? <p className="code-caption">{caption}</p> : null}
    </Slide>
  )
}
