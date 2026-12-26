/** Small companion prints for the writing and education sections. */
export function PressPrint() {
  return (
    <svg viewBox="0 0 360 192" aria-hidden="true">
      <path fill="#f8dcd9" d="M0 0h360v192H0z"/>
      <circle cx="114" cy="82" r="64" fill="#ffcb8b"/>
      <path fill="#bce5da" d="M0 126h360v66H0z"/>
      <ellipse cx="179" cy="161" rx="143" ry="9" fill="#8dbdb7"/>
      <g fill="#38576c">
        <rect x="98" y="65" width="164" height="39" rx="6"/>
        <path d="M87 70h186v9H87zM105 74H69V56h5v13h31z"/>
        <path fill="#fffaed" d="M117 78V16h105l18 18v44z"/>
        <path fill="#c7b99e" d="M222 16v18h18z"/>
        <path stroke="#797b70" strokeWidth="3" d="M135 33h53m-53 12h87m-87 10h87m-87 10h59"/>
        <path fill="#72b6b0" d="M99 86h162l17 59H82z"/>
        <path d="M82 144h196v14H82zM111 96h138l9 40H102z"/>
        <circle cx="180" cy="87" r="6" fill="#ebbc73"/>
        {[0,1,2].map(row => <g key={row} fill="#f7f0e1">
          {Array.from({length:12-row},(_,i)=><circle key={i} cx={119.5+11*i+row*5.5} cy={102+10*row} r="3.6"/>)}
        </g>)}
        <path stroke="#f7f0e1" strokeWidth="5" d="M144 131h72"/>
        <path fill="#dc8076" d="M24 120h35v35H24z"/>
        <circle cx="60" cy="135" r="9" fill="none" stroke="#dc8076" strokeWidth="5"/>
        <path stroke="#f7f0e1" strokeWidth="3" fill="none" d="M35 112q6-7 0-14t0-14m10 28q6-7 0-14"/>
      </g>
    </svg>
  )
}

export function CoastPrint() {
  return (
    <svg viewBox="0 0 360 156" aria-hidden="true">
      <path fill="#c8ecf2" d="M0 0h360v156H0z"/>
      <circle cx="239" cy="69" r="39" fill="#ffd683"/>
      <path d="M0 70Q64 58 142 95H0M360 58Q301 66 276 95H360" fill="#8cc5ad"/>
      <path fill="#74c5c9" d="M0 91h360v65H0z"/>
      <path stroke="#f5e5c1" strokeWidth="2" d="M211 98h54m-39 8h46m-63 8h32m-136-12h43m153 15h37m-61 17h20"/>
      <path fill="#ffe3b8" d="M0 107q130 4 282 49H0z"/>
      <g fill="#367470">
        <path d="M18 156Q21 76 89 37Q36 87 35 156z"/>
        {[0,42,88,143,191,240,298].map(angle=><path key={angle} transform={`translate(85 41) rotate(${angle})`} d="M0 0Q41-28 69 17L48 7l-6-9 1 8-16-4-4-7-1 6z"/>)}
        <path d="M164 87h29l-6 6h-17zM179 57v27h-15z"/>
      </g>
      <path fill="#fff6dc" d="M181 65v19h10z"/>
      <path fill="none" stroke="#367470" strokeWidth="2" d="M275 28q6-1 10 4 4-7 11-7m-37 17q4-1 7 3 4-6 9-5"/>
    </svg>
  )
}
