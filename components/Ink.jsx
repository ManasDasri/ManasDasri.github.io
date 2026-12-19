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
    box: [0, 4, 152, 130],
    art: (
      <>
        <path className="ink-i" d="M42 131C42 108 56 97 80 97C104 97 119 108 119 131Z" />
        <g className="ink-arm">
          <path className="ink-l ink-r" d="M94 112C111 111 120 98 119 78" />
          <path className="ink-lw ink-r" d="M94 112C111 111 120 98 119 78" />
          <path className="ink-w" d="M110 80C108 73 104 69 99 64C95 58 101 53 106 57L111 61L108 46C107 39 116 37 118 44L120 55L122 41C123 34 132 35 131 43L129 58L133 51C137 46 144 50 141 57C138 65 133 72 129 80Q119 85 110 80Z" />
          <path className="ink-d" d="M141 55C138 65 133 72 129 80Q124 83 119 82C127 78 131 68 133 58L137 53Z" />
          <path className="ink-t" d="M113 69Q118 72 119 78M111 81Q119 86 129 81" />
        </g>
        <path className="ink-w" d="M28 131C28 109 44 97 68 97C92 97 108 109 108 131Z" />
        <path className="ink-d" d="M46 102Q68 112 92 102Q106 110 108 131H92C92 118 82 111 66 111Q52 110 46 102Z" />
        <path className="ink-lw ink-r" d="M96 113L101 112" />
        <path className="ink-w" d="M98 55C108 52 109 68 99 68Z" />
        <path className="ink-w" d="M68 27C88 27 101 41 101 60C101 80 87 93 68 93C49 93 35 80 35 60C35 41 48 27 68 27Z" />
        <path className="ink-d" d="M92 37C102 58 94 82 64 92.500C88 95 101 80 101 60C101 51 98 43 92 37Z" />
        <path className="ink-s" d="M66 27C61 20 66 12 74 14M71 27C70 21 75 17 81 20" />
        <ellipse className="ink-p" cx="50" cy="71" rx="5.5" ry="3.4" />
        <ellipse className="ink-p" cx="87" cy="71" rx="5.5" ry="3.4" />
        <path className="ink-t" d="M53 47Q58 43 63 46M76 46Q81 43 86 47" />
        <ellipse className="ink-i ink-n" cx="59" cy="59" rx="4.3" ry="6.2" />
        <ellipse className="ink-i ink-n" cx="80" cy="59" rx="4.3" ry="6.2" />
        <path className="ink-k ink-k1" d="M58 54.300a1.8 2 0 1 0 .1 0M79 54.300a1.8 2 0 1 0 .1 0" />
        <path className="ink-i ink-s" d="M60 71Q69.5 75 79 71Q78 83 69.5 83Q61 83 60 71Z" />
        <path className="ink-o ink-n" d="M64 80Q69.5 75 75 80Q69.5 84 64 80Z" />
        <path className="ink-b" d="M5 94L58 87L64 123L11 131Z" />
        <path className="ink-d" d="M11 131L64 123L58 87L54 112L30 118Z" />
        <path className="ink-t" d="M11 130L28 112M64 122L42 109" />
        <path className="ink-sky ink-s" d="M5 94L58 87L39 110Q35 114 30 112Z" />
        <path className="ink-o ink-s" d="M37 121C26 115 26 105 32 104C35 103 37 106 37 108C38 105 42 103 45 106C48 110 44 117 37 121Z" />
        <path className="ink-k" d="M30 110Q30 107 33 106.500L33.5 108.500Q32 109 32 111Z" />
        <path className="ink-w ink-s" d="M72 98C65 96 54 97 54 101C54 104 58 104.5 62 104C55 104 53 107 54 109C55 111 59 111.5 63 111C57 111 55 114 57 116C59 118.5 66 119 72 117C78 114 78 101 72 98Z" />
      </>
    ),
    bits: <path className="ink-s" d="M139 33L144 26M147 45L152 42" />,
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
