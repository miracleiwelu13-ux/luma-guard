import './Lumi.css'

// Lumi, the LumaGuard mascot. Pure SVG, so no image files are needed.
// mood: 'happy' (default) or 'cheer'
export default function Lumi({ size = 300, mood = 'happy', className = '' }) {
  const cheer = mood === 'cheer'
  return (
    <svg
      className={`lumi ${cheer ? 'lumi-cheer' : ''} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 300 300"
      role="img"
      aria-label="Lumi, the LumaGuard mascot"
    >
      <defs>
        <radialGradient id="lumiBody" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#BFE2FF" />
          <stop offset=".55" stopColor="#4DA6FF" />
          <stop offset="1" stopColor="#0A6FE0" />
        </radialGradient>
        <radialGradient id="lumiGlow">
          <stop offset="0" stopColor="#0A84FF" stopOpacity=".55" />
          <stop offset="1" stopColor="#0A84FF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lumiBulb">
          <stop offset="0" stopColor="#FFF6C2" />
          <stop offset="1" stopColor="#FFC93C" />
        </radialGradient>
      </defs>

      <circle cx="150" cy="165" r="140" fill="url(#lumiGlow)" />

      <g className="lumi-bob">
        <ellipse className="lumi-wing lumi-wing-l" cx="70" cy="150" rx="34" ry="52" fill="#BFE2FF" fillOpacity=".45" />
        <ellipse className="lumi-wing lumi-wing-r" cx="230" cy="150" rx="34" ry="52" fill="#BFE2FF" fillOpacity=".45" />

        <path d="M150 90 C150 68 160 52 174 44" stroke="#4DA6FF" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle className="lumi-bulb-glow" cx="176" cy="42" r="16" fill="#FFC93C" />
        <circle cx="176" cy="42" r="9" fill="url(#lumiBulb)" />

        <ellipse cx="150" cy="172" rx="82" ry="76" fill="url(#lumiBody)" />
        <ellipse cx="118" cy="130" rx="26" ry="14" transform="rotate(-25 118 130)" fill="#fff" fillOpacity=".35" />

        {cheer ? (
          <>
            <path d="M103 168 Q120 150 137 168" stroke="#0B1B35" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M163 168 Q180 150 197 168" stroke="#0B1B35" strokeWidth="5" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <g className="lumi-eye">
              <ellipse cx="120" cy="165" rx="17" ry="21" fill="#fff" />
              <circle cx="123" cy="169" r="10" fill="#0B1B35" />
              <circle cx="127" cy="164" r="4" fill="#fff" />
            </g>
            <g className="lumi-eye">
              <ellipse cx="180" cy="165" rx="17" ry="21" fill="#fff" />
              <circle cx="183" cy="169" r="10" fill="#0B1B35" />
              <circle cx="187" cy="164" r="4" fill="#fff" />
            </g>
          </>
        )}

        <ellipse cx="96" cy="196" rx="11" ry="7" fill="#FF8FB1" fillOpacity=".55" />
        <ellipse cx="204" cy="196" rx="11" ry="7" fill="#FF8FB1" fillOpacity=".55" />

        {cheer ? (
          <>
            <path d="M130 198 Q150 232 170 198 Z" fill="#0B1B35" />
            <ellipse cx="150" cy="215" rx="9" ry="4.5" fill="#FF8FB1" />
          </>
        ) : (
          <path d="M134 200 Q150 218 166 200" stroke="#0B1B35" strokeWidth="5" fill="none" strokeLinecap="round" />
        )}
      </g>

      <path className="lumi-spark s1" d="M44 70 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#FFF6C2" />
      <path className="lumi-spark s2" d="M254 92 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff" />
      <path className="lumi-spark s3" d="M240 250 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FFF6C2" />
    </svg>
  )
}
