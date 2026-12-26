import { writing } from '../data/portfolioData'
import './TechnicalWriting.css'

export default function TechnicalWriting() {
  return (
    <div className="technical-writing">
      <h3>Technical Writing</h3>
      <div className="current-blog">
        <p>I write <a href={writing.blog.url}>{writing.blog.name}</a> on Substack, where I explain how language models work in production and cover the week’s AI news.</p>
        <p>Start here · <a href={writing.blog.featured.url}>{writing.blog.featured.title}</a></p>
      </div>
      <p>Past freelance roles · Remote</p>
      <ul>
        {writing.roles.map(({ company, role, period }) => (
          <li key={company}>
            <span><strong>{company}</strong> · {role}</span>
            <span>{period}</span>
          </li>
        ))}
      </ul>
      <a href={writing.archive}>Read my MarkTechPost articles <span aria-hidden="true">↗</span></a>
    </div>
  )
}
