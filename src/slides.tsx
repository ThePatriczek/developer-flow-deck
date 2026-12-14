import { Slide } from '@revealjs/react'
import type { CSSProperties, ReactNode } from 'react'

type TitleSlideProps = {
  title: ReactNode
  tagline: string
  notes?: string
}

export function TitleSlide({ title, tagline, notes }: TitleSlideProps) {
  return (
    <Slide className="slide-center title-slide" notes={notes}>
      <h1>{title}</h1>
      <p className="tagline">{tagline}</p>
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

type TopicDetails = {
  what: string
  purpose: string
  why: string
  impact: string
  example: ReactNode
}

type TopicHeading = {
  title: string
  notes?: string
}

export type Topic = TopicHeading & (
  | TopicDetails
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
      <Slide className="content-slide comparison-slide" notes={topic.notes}>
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
      </Slide>
    )
  }

  return (
    <BulletSlide
      title={topic.title}
      bullets={topicRows.map(([key, label]) => <><strong>{label}</strong> — {topic[key]}</>)}
      notes={topic.notes}
    />
  )
}
