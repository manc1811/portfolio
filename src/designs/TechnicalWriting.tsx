import { writing as englishWriting } from '../data/portfolioData'
import { japaneseWriting } from '../data/japanese'
import { useJapanese } from '../language'
import './TechnicalWriting.css'

export default function TechnicalWriting() {
  const japanese = useJapanese()
  const writing = japanese ? japaneseWriting : englishWriting

  return (
    <div className="technical-writing">
      <h3>{japanese ? '技術記事の執筆' : 'Technical Writing'}</h3>
      <div className="current-blog">
        {japanese ? (
          <p>Substackで<a href={writing.blog.url}>{writing.blog.name}</a>を執筆し、本番環境における言語モデルの仕組みの解説や、週ごとのAIニュースを発信しています（英語）。</p>
        ) : (
          <p>I write <a href={writing.blog.url}>{writing.blog.name}</a> on Substack, where I explain how language models work in production and cover the week’s AI news.</p>
        )}
        <p>{japanese ? 'おすすめの記事' : 'Start here'} · <a href={writing.blog.featured.url}>{writing.blog.featured.title}</a></p>
      </div>
      <p>{japanese ? '過去のフリーランス経験 · リモート' : 'Past freelance roles · Remote'}</p>
      <ul>
        {writing.roles.map(({ company, role, period }) => (
          <li key={company}>
            <span><strong>{company}</strong> · {role}</span>
            <span>{period}</span>
          </li>
        ))}
      </ul>
      <a href={writing.archive}>{japanese ? 'MarkTechPostの執筆記事を読む（英語）' : 'Read my MarkTechPost articles'} <span aria-hidden="true">↗</span></a>
    </div>
  )
}
