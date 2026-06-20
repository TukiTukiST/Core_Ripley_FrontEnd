/**
 * Logo de marca de Banco Ripley — Core Financiero.
 * Isotipo: cuadrado morado con "R" blanca + franja de colores Ripley.
 */
export default function Logo({ size = 44, wordmark = true, variant = 'dark' }) {
  const textColor = variant === 'light' ? '#ffffff' : '#6B2D8B'
  const subColor  = variant === 'light' ? 'rgba(255,255,255,.8)' : '#6b6b7b'
  const nameSize  = Math.round(size * 0.5)
  const subSize   = Math.max(9, Math.round(size * 0.23))

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Banco Ripley"
        role="img"
      >
        <rect x="0" y="0" width="48" height="48" rx="10" fill="#6B2D8B" />
        <rect x="12" y="10" width="5.5" height="28" rx="2" fill="#fff" />
        <path d="M17.5 10 h8 a8.5 8.5 0 0 1 0 17 h-8" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="22" y1="27" x2="34" y2="38" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="0"  y="41" width="20" height="7" fill="#6B2D8B" />
        <rect x="20" y="41" width="10" height="7" fill="#E31837" />
        <rect x="30" y="41" width="9"  height="7" fill="#F7941D" />
        <rect x="39" y="41" width="9"  height="7" fill="#FFC107" />
      </svg>

      {wordmark && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.04 }}>
          <span style={{ fontWeight: 800, fontSize: nameSize, color: textColor, letterSpacing: '-0.5px' }}>
            banco ripley
          </span>
          <span style={{ fontSize: subSize, fontWeight: 700, color: subColor, letterSpacing: '1.2px' }}>
            CORE FINANCIERO
          </span>
        </span>
      )}
    </span>
  )
}
