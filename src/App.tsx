import Folio from './designs/Folio'
import Signal from './designs/Signal'
import Studio from './designs/Studio'

const designs = { Folio, Signal, Studio }
const names = Object.keys(designs) as (keyof typeof designs)[]
const query = new URLSearchParams(location.search)
const selected = names.find(name => name.toLowerCase() === query.get('design')) ?? 'Folio'
const Design = designs[selected]

export default function App() {
  return (
    <>
      {query.has('design') && (
        <nav className="design-picker" aria-label="Compare portfolio designs">
          {names.map(name => (
            <a key={name} href={`?design=${name.toLowerCase()}`}
              aria-current={name === selected ? 'page' : undefined}>
              {name}
            </a>
          ))}
        </nav>
      )}
      <Design />
    </>
  )
}
