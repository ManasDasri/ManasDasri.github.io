const ART = {
  Rocket: {
    box: [0, -6, 100, 140],
    art: (
      <>
        <path className="ink-o" d="M38 94C33 110 43 117 50 129C57 117 67 110 62 94Z" />
        <path className="ink-y ink-s" d="M44 95C43 105 47 108 50 114C53 108 57 105 56 95Z" />
        <path className="ink-b" d="M32 60C17 68 12 82 15 98L36 86Z" />
        <path className="ink-b" d="M68 60C83 68 88 82 85 98L64 86Z" />
        <path className="ink-w" d="M50 4C71 24 75 56 66 94H34C25 56 29 24 50 4Z" />
        <path className="ink-i ink-n" d="M62 26C74 48 74 70 66 94H57C65 70 66 48 62 26Z" />
        <path className="ink-o" d="M50 4C59 12 65 22 68 34C57 29 43 29 32 34C35 22 41 12 50 4Z" />
        <circle className="ink-b" cx="47" cy="54" r="11" />
        <path className="ink-s" d="M41 53q2-5 7-5" />
        <path d="M31 81Q48 87 68 81" />
      </>
    ),
  },
  Globe: {
    box: [22, 14, 122, 116],
    art: (
      <>
        <circle className="ink-i" cx="87" cy="77" r="46" />
        <circle className="ink-b" cx="78" cy="70" r="46" />
        <path className="ink-g" d="M46 37C57 27 71 24 83 26C85 36 73 38 71 46C63 52 51 50 41 56C37 50 41 42 46 37Z" />
        <path className="ink-g" d="M103 33C113 39 121 52 123 66C112 64 103 58 99 50C95 42 99 38 103 33Z" />
        <path className="ink-g" d="M36 84C46 80 56 88 55 97C64 100 64 109 60 112C48 108 39 98 36 84Z" />
        <ellipse className="ink-i ink-n" cx="70" cy="68" rx="3.8" ry="5.6" />
        <ellipse className="ink-i ink-n" cx="93" cy="68" rx="3.8" ry="5.6" />
        <path className="ink-s" d="M74 81q8 7 16 0" />
      </>
    ),
  },
  Spark: {
    box: [0, 0, 84, 88],
    art: (
      <>
        <path className="ink-i" d="M46 10Q52 40 80 47Q52 54 46 84Q40 54 12 47Q40 40 46 10Z" />
        <path className="ink-y" d="M38 5Q44 34 72 41Q44 48 38 78Q32 48 4 41Q32 34 38 5Z" />
        <path className="ink-s" d="M36 26Q34 34 27 37" />
      </>
    ),
  },
  Plane: {
    box: [0, 0, 124, 96],
    art: (
      <>
        <path className="ink-i" d="M114 8L42 55L48 86L60 63Z" />
        <path className="ink-w" d="M114 8L6 40L42 55Z" />
        <path className="ink-b" d="M114 8L59 62L88 82Z" />
      </>
    ),
    bits: <path className="ink-s" d="M10 64L24 60M14 83L34 76" />,
  },
  Buddy: {
    box: [0, 0, 140, 136],
    art: (
      <>
        <path className="ink-i" d="M40 130C40 106 54 94 79 94C103 94 119 106 119 130Z" />
        <g className="ink-arm">
          <path className="ink-l ink-r" d="M94 108C112 106 120 90 117 68" />
          <path className="ink-lw ink-r" d="M94 108C112 106 120 90 117 68" />
        </g>
        <path className="ink-w" d="M28 130C28 106 44 94 68 94C92 94 108 106 108 130Z" />
        <path className="ink-lw ink-r" d="M96 109L100 107" />
        <circle className="ink-w" cx="68" cy="60" r="32" />
        <ellipse className="ink-i ink-n" cx="59" cy="58" rx="3.6" ry="5.6" />
        <ellipse className="ink-i ink-n" cx="81" cy="58" rx="3.6" ry="5.6" />
        <path className="ink-s" d="M60 72q10 9 20 0" />
        <path className="ink-b" d="M8 92L58 86L63 121L13 127Z" />
        <path className="ink-s" d="M9 93L37 109L58 87" />
        <path className="ink-o ink-s" d="M38 117C28 111 28 102 33 101C36 100 38 103 38 105C39 102 43 100 46 103C49 107 45 113 38 117Z" />
      </>
    ),
    bits: <path className="ink-s" d="M130 56L136 50M128 72H137" />,
  },
  Astronaut: {
    box: [0, 0, 118, 134],
    art: (
      <>
        <path className="ink-i" d="M34 70H94V108H34Z" />
        <path className="ink-w" d="M38 78C24 76 12 84 8 96C6 104 17 108 21 101C25 95 32 94 40 96Z" />
        <path className="ink-w" d="M82 78C96 78 106 70 110 58C112 50 101 46 97 53C94 60 88 62 78 64Z" />
        <path className="ink-w" d="M42 100L36 124C35 131 51 133 53 126L59 110L66 126C69 133 84 129 82 122L77 100Z" />
        <path className="ink-w" d="M38 70H81L80 108C68 114 52 114 40 108Z" />
        <path className="ink-o ink-s" d="M48 86H70V99H48Z" />
        <circle className="ink-i" cx="64" cy="43" r="35" />
        <circle className="ink-w" cx="59" cy="40" r="35" />
        <path className="ink-b" d="M36 41C36 25 46 20 60 20C75 20 84 26 84 41C84 56 74 61 60 61C45 61 36 56 36 41Z" />
        <ellipse className="ink-i ink-n" cx="52" cy="39" rx="3.6" ry="5.4" />
        <ellipse className="ink-i ink-n" cx="70" cy="39" rx="3.6" ry="5.4" />
        <path className="ink-s" d="M55 49q6 6 12 0" />
      </>
    ),
  },
};

export default function Ink({ name, size, rotate = 0 }) {
  const { box, art, bits } = ART[name];
  return (
    <svg className="ink" viewBox={box.join(' ')} width={size} height={(size * box[3]) / box[2]} style={{ rotate: `${rotate}deg` }} aria-hidden="true">
      <g className="ink-cutout">
        <g className="ink-lines">{art}</g>
      </g>
      {bits && <g className="ink-lines ink-bits">{bits}</g>}
    </svg>
  );
}

export function InkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {[3, 8, 14].map((seed, i) => (
        <filter key={seed} id={`ink-${i}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" seed={seed} />
          <feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
      <filter id="ink-cutout" x="-10%" y="-10%" width="120%" height="120%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="edge" />
        <feFlood floodColor="#fff" />
        <feComposite in2="edge" operator="in" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
  );
}
