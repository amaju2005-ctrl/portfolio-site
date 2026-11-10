export function RocketSketch({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={
        compact ? 'rocket-sketch rocket-sketch-compact' : 'rocket-sketch'
      }
      viewBox="0 0 240 460"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M119 18C87 49 70 92 69 148L72 333C72 351 83 366 101 373L139 373C157 365 168 350 168 332L171 149C169 94 151 49 119 18Z" />
        <path d="M78 109C100 119 140 119 162 108" />
        <path d="M73 278C96 288 143 288 167 277" />
        <path d="M72 326C49 337 34 365 31 409L95 374" />
        <path d="M168 326C192 337 207 365 210 409L145 374" />
        <path d="M104 374L102 410L138 410L136 374" />
        <path d="M106 412C105 427 110 440 120 451C130 440 135 427 134 412" />
        <path d="M95 412C91 426 94 438 102 447" />
        <path d="M145 412C149 426 146 438 138 447" />
        <circle cx="120" cy="188" r="34" />
        <circle cx="120" cy="188" r="28" />
        <path d="M99 181C111 170 129 168 141 176" />
        <path d="M92 248C110 255 130 255 148 247" />
        <path d="M95 263C112 268 130 268 146 262" />
        <path d="M113 72L119 48L125 72" />
        <path d="M84 303C105 311 137 311 157 303" />
      </g>
      <g
        className="rocket-pencil-marks"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d="M63 88L48 73M177 88L192 73M55 218L34 218M185 218L206 218" />
        <path d="M48 73L41 66M192 73L199 66M34 218L25 218M206 218L215 218" />
      </g>
    </svg>
  );
}
