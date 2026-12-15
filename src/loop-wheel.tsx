import { Slide } from '@revealjs/react'
import type { CSSProperties } from 'react'
import { SpeakerNotes } from './slides'

type Point = { x: number; y: number }

export type WheelStep = {
  name: string
  tools: string[]
}

export type WheelFeedback = {
  from: number
  to: number
  label: string
  labelOffset: Point
}

const RX = 640
const RY = 318
const NODE_WIDTH = 340
const NODE_HEIGHT = 158
const CLEARANCE = 14
const STEP_DELAY = 550
const TOOL_DELAY = 110
const FIRST_DELAY = 300

const angleOf = (index: number, count: number) => -Math.PI / 2 + (index * 2 * Math.PI) / count
const onEllipse = (angle: number): Point => ({ x: RX * Math.cos(angle), y: RY * Math.sin(angle) })

const insideNode = (point: Point, center: Point) =>
  Math.abs(point.x - center.x) < NODE_WIDTH / 2 + CLEARANCE &&
  Math.abs(point.y - center.y) < NODE_HEIGHT / 2 + CLEARANCE

function leaveNode(angle: number, center: Point, direction: 1 | -1) {
  let current = angle
  while (insideNode(onEllipse(current), center)) current += direction * (Math.PI / 720)
  return current
}

function arcPoints(from: number, to: number, fromCenter: Point, toCenter: Point) {
  const start = leaveNode(from, fromCenter, 1)
  const end = leaveNode(to, toCenter, -1)
  return Array.from({ length: 41 }, (_, sample) => onEllipse(start + ((end - start) * sample) / 40))
}

function arrowHead(tip: Point, before: Point) {
  const angle = Math.atan2(tip.y - before.y, tip.x - before.x)
  const corner = (offset: number) => ({
    x: tip.x - 18 * Math.cos(angle + offset),
    y: tip.y - 18 * Math.sin(angle + offset),
  })
  const left = corner(0.45)
  const right = corner(-0.45)
  return `${tip.x},${tip.y} ${left.x},${left.y} ${right.x},${right.y}`
}

function edgeToward(center: Point, target: Point): Point {
  const dx = target.x - center.x
  const dy = target.y - center.y
  const scale = Math.min((NODE_WIDTH / 2 + CLEARANCE) / Math.abs(dx || 1), (NODE_HEIGHT / 2 + CLEARANCE) / Math.abs(dy || 1))
  return { x: center.x + dx * scale, y: center.y + dy * scale }
}

function feedbackCurve(from: Point, to: Point) {
  const control = { x: (from.x + to.x) * 0.25, y: (from.y + to.y) * 0.25 }
  const start = edgeToward(from, control)
  const end = edgeToward(to, control)
  const at = (t: number): Point => ({
    x: (1 - t) ** 2 * start.x + 2 * (1 - t) * t * control.x + t ** 2 * end.x,
    y: (1 - t) ** 2 * start.y + 2 * (1 - t) * t * control.y + t ** 2 * end.y,
  })
  return {
    path: `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`,
    head: arrowHead(end, at(0.95)),
    middle: at(0.5),
  }
}

const delay = (milliseconds: number) => ({ '--delay': `${milliseconds}ms` }) as CSSProperties

type LoopWheelSlideProps = {
  title: string
  steps: WheelStep[]
  feedback: WheelFeedback[]
  activeStep?: number
  notes?: readonly string[]
}

export function LoopWheelSlide({ title, steps, feedback, activeStep, notes }: LoopWheelSlideProps) {
  const centers = steps.map((_, index) => onEllipse(angleOf(index, steps.length)))
  const loopDone = FIRST_DELAY + steps.length * STEP_DELAY
  const orbit = `M ${RX} 0 A ${RX} ${RY} 0 1 1 ${-RX} 0 A ${RX} ${RY} 0 1 1 ${RX} 0`
  const isOverview = activeStep === undefined
  return (
    <Slide className={isOverview ? 'wheel-slide wheel-overview' : 'wheel-slide wheel-phase'}>
      <div className="slide-layout">
        <h3>{title}</h3>
        <svg className="loop-wheel" viewBox="-850 -440 1700 880" role="img" aria-label={title}>
          <g className="wheel-center" style={delay(loopDone + 600)}>
            <text className="wheel-center-title" x="0" y="40">
              každý průchod zpřísní další
            </text>
          </g>
          {isOverview && (
            <circle className="wheel-pulse" r="9" style={delay(loopDone + 900)}>
              <animateMotion dur="9s" repeatCount="indefinite" path={orbit} />
            </circle>
          )}
          {steps.map((_, index) => {
            const next = (index + 1) % steps.length
            const points = arcPoints(
              angleOf(index, steps.length),
              angleOf(index + 1, steps.length),
              centers[index],
              centers[next],
            )
            const start = FIRST_DELAY + index * STEP_DELAY + 220
            return (
              <g key={`arc-${index}`} className={next === activeStep ? 'wheel-incoming' : undefined}>
                <path
                  className="wheel-arc"
                  pathLength={1}
                  d={`M ${points.map((point) => `${point.x} ${point.y}`).join(' L ')}`}
                  style={delay(start)}
                />
                <polygon
                  className="wheel-head"
                  points={arrowHead(points[points.length - 1], points[points.length - 3])}
                  style={delay(start + 320)}
                />
              </g>
            )
          })}
          {feedback.map((loop, index) => {
            const curve = feedbackCurve(centers[loop.from], centers[loop.to])
            const start = loopDone + 200 + index * 500
            return (
              <g key={`feedback-${loop.label}`} className="wheel-feedback" style={delay(start)}>
                <path className="wheel-feedback-path" d={curve.path} />
                <polygon className="wheel-feedback-head" points={curve.head} />
                <text className="wheel-feedback-label" x={curve.middle.x + loop.labelOffset.x} y={curve.middle.y + loop.labelOffset.y}>
                  {loop.label}
                </text>
              </g>
            )
          })}
          {steps.map((step, index) => (
            <g
              key={step.name}
              className={index === activeStep ? 'wheel-node wheel-active' : 'wheel-node'}
              transform={`translate(${centers[index].x - NODE_WIDTH / 2} ${centers[index].y - NODE_HEIGHT / 2})`}
              style={delay(FIRST_DELAY + index * STEP_DELAY)}
            >
              <rect width={NODE_WIDTH} height={NODE_HEIGHT} />
              <text className="wheel-node-no" x="20" y="34">
                {String(index + 1).padStart(2, '0')}
              </text>
              <text className="wheel-node-name" x="62" y="38">
                {step.name}
              </text>
              {step.tools.map((tool, line) => (
                <g
                  key={tool}
                  className="wheel-tool"
                  style={delay(FIRST_DELAY + index * STEP_DELAY + 160 + line * TOOL_DELAY)}
                >
                  <rect className="wheel-tool-mark" x="22" y={68 + line * 30} width="8" height="8" />
                  <text className="wheel-node-what" x="40" y={77 + line * 30}>
                    {tool}
                  </text>
                </g>
              ))}
            </g>
          ))}
        </svg>
      </div>
      <SpeakerNotes items={notes} />
    </Slide>
  )
}
