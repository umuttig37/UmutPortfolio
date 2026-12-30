import { Fragment } from 'react'

export function Words({ children }: { children: string }) {
  const words = children.trim().split(/\s+/)
  const step = Math.min(28, 380 / words.length)

  return (
    <span className="word-line reveal-target">
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span style={{ animationDelay: `${index * step}ms` }}>{word}</span>
        </Fragment>
      ))}
    </span>
  )
}
