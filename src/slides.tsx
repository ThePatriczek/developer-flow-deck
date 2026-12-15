import { Slide } from '@revealjs/react'
import type { CSSProperties, ReactNode } from 'react'

type AudienceQuestions = readonly [string, string, string]

type SpeakerNotesProps = {
  items?: readonly string[]
  audienceQuestions?: AudienceQuestions
}

export function SpeakerNotes({ items, audienceQuestions }: SpeakerNotesProps) {
  if (!items?.length && !audienceQuestions) return null

  return (
    <aside className="notes" hidden>
      <ul>
        {items?.map((item, index) => <li key={index}>{item}</li>)}
        {audienceQuestions && (
          <li>
            <strong>Otázky pro publikum</strong>
            <ul>
              {audienceQuestions.map((question) => <li key={question}>{question}</li>)}
            </ul>
          </li>
        )}
      </ul>
    </aside>
  )
}

type TitleSlideProps = {
  title: ReactNode
  tagline: string
  notes?: readonly string[]
  audienceQuestions?: AudienceQuestions
}

export function TitleSlide({ title, tagline, notes, audienceQuestions }: TitleSlideProps) {
  return (
    <Slide className="slide-center title-slide">
      <div className="slide-layout">
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
      </div>
      <SpeakerNotes items={notes} audienceQuestions={audienceQuestions} />
    </Slide>
  )
}

type BulletSlideProps = {
  title: string
  bullets: ReactNode[]
  notes?: readonly string[]
  audienceQuestions?: AudienceQuestions
}

export function BulletSlide({ title, bullets, notes, audienceQuestions }: BulletSlideProps) {
  return (
    <Slide className="content-slide">
      <div className="slide-layout">
        <h3>{title}</h3>
        <ul className="bullets">
          {bullets.map((bullet, position) => (
            <li key={position} style={{ '--i': position } as CSSProperties}>
              {bullet}
            </li>
          ))}
        </ul>
      </div>
      <SpeakerNotes items={notes} audienceQuestions={audienceQuestions} />
    </Slide>
  )
}

type TopicDetails = {
  what: string
  purpose: string
  why: string
  impact: string
  example: ReactNode
}

type TopicHeading = {
  title: string
  audienceQuestions: AudienceQuestions
  notes?: readonly string[]
}

export type Topic = TopicHeading & (
  | (TopicDetails & { highlightImpact?: boolean })
  | { typescript: TopicDetails & { tool: string }; java: TopicDetails & { tool: string } }
)

const topicRows = [
  ['what', 'Co to je'],
  ['purpose', 'K čemu'],
  ['why', 'Proč to máme'],
  ['impact', 'Dopad'],
  ['example', 'Ukázka'],
] as const

export function TopicSlide(topic: Topic) {
  if ('typescript' in topic) {
    return (
      <Slide className="content-slide comparison-slide">
        <div className="slide-layout">
          <h3>{topic.title}</h3>
          <table className="topic-comparison" aria-label={topic.title}>
            <thead>
              <tr>
                <td />
                <th scope="col"><span>JS/TS</span>{topic.typescript.tool}</th>
                <th scope="col"><span>Java</span>{topic.java.tool}</th>
              </tr>
            </thead>
            <tbody>
              {topicRows.map(([key, label]) => (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  <td>{topic.typescript[key]}</td>
                  <td>{topic.java[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SpeakerNotes items={topic.notes} audienceQuestions={topic.audienceQuestions} />
      </Slide>
    )
  }

  return (
    <BulletSlide
      title={topic.title}
      bullets={topicRows.map(([key, label]) => {
        if (key === 'impact' && topic.highlightImpact) {
          return (
            <span className="topic-warning">
              <strong>POZOR NA NASTAVENÍ MIMO REPOZITÁŘ</strong>
              <span>{topic.impact}</span>
            </span>
          )
        }

        return <><strong className="topic-label">{label}</strong>{' '}{topic[key]}</>
      })}
      notes={topic.notes}
      audienceQuestions={topic.audienceQuestions}
    />
  )
}

type ToolRow =
  | { area: string; typescript: string; java: string }
  | { area: string; shared: string }

type ToolMapSlideProps = {
  title: string
  rows: ToolRow[]
}

export function ToolMapSlide({ title, rows }: ToolMapSlideProps) {
  return (
    <Slide className="content-slide tool-map-slide">
      <div className="slide-layout">
        <h3>{title}</h3>
        <table className="tool-map">
          <thead>
            <tr>
              <th scope="col">Oblast</th>
              <th scope="col">JS/TS</th>
              <th scope="col">Java</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.area}>
                <th scope="row">{row.area}</th>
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
      </div>
    </Slide>
  )
}
