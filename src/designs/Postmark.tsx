const stamps = {
  Japan: <><circle cx="60" cy="49" r="11" fill="currentColor"/><path d="M21 82 48 57 57 65 72 49 99 82Z M60 62l8 3 5-4 9 4 M30 88h60"/></>,
  Netherlands: <><path d="M45 86l5-27 10-8 10 8 5 27zM34 86h52M55 86V74h10v12"/><g className="mill">{[0,90,180,270].map(angle=><path key={angle} transform={`rotate(${angle+28} 60 56)`} d="M60 56V30h8v18h-8" />)}</g></>,
  'United States': <><path d="M28 84h64V47H28zM36 47V33h48v14M36 56h20v18H36zM63 56h21m-21 9h21m-21 9h21M43 40h34"/></>,
}

export default function Postmark({ location }: { location: string }) {
  const country = location.startsWith('Tokyo') ? 'Japan' : location.startsWith('Netherlands') ? 'Netherlands' : 'United States'
  return (
    <svg className="postmark" viewBox="0 0 164 120" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="60" cy="60" r="56" strokeDasharray="2 3" strokeWidth="4"/>
      <circle cx="60" cy="60" r="51"/>
      {stamps[country]}
      <path className="post-lines" d="M98 44q17-8 32 0t32 0M98 52q17-8 32 0t32 0M98 60q17-8 32 0t32 0M98 68q17-8 32 0t32 0"/>
    </svg>
  )
}
