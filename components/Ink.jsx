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
    box: [-5, 1, 228, 189],
    art: (
      <>
        <g className="ink-arm">
          <path className="ink-w" d="M158 116C157 105 154 99 149 92C145 86 151 81 156 86L161 92L158 68C157 61 166 59 168 66L170 82L171 62C171 55 180 55 180 62L180 83L185 67C187 61 195 63 193 70L190 88L194 80C198 75 204 79 201 85C198 96 191 104 183 116Z" />
          <path className="ink-d" d="M201 85C198 96 191 104 183 116H173C183 106 188 98 190 88L196 79Z" />
          <path className="ink-t" d="M161 92Q164 96 163 101M168 106Q175 102 183 103" />
          <path className="ink-i" d="M126 152C146 150 155 138 156 114L184 116C186 152 172 180 140 190H120Z" />
          <path className="ink-t ink-x" d="M157 122Q170 127 183 124M176 136Q174 152 164 164M170 134Q168 144 162 152" />
        </g>
        <path className="ink-i" d="M28 190C30 160 50 147 74 142L118 142C140 146 152 160 154 190Z" />
        <path className="ink-t ink-x" d="M136 190C138 178 136 170 131 162M104 160Q112 166 114 176" />
        <path className="ink-w" d="M67 76C59 72 58 84 63 91C65 95 69 95 70 92ZM126 76C134 72 135 84 130 91C128 95 124 95 123 92Z" />
        <path className="ink-w" d="M66 64C65 84 68 98 76 107C84 116 92 123 97 123C102 123 110 116 117 107C125 98 128 84 127 64L122 44H72Z" />
        <path className="ink-d" d="M127 66C127 92 116 110 94 122C102 125 110 116 117 107C125 98 128 84 127 66ZM68 62H126L125 74L118 82L110 76L98 91L84 76L73 83L68 76Z" />
        <path className="ink-i" d="M77 115C86 126 108 126 117 115L122 144C108 154 86 154 72 144Z" />
        <path className="ink-t ink-x" d="M77 124C88 133 106 133 117 124M75 142C88 150 106 150 119 142" />
        <path className="ink-s" d="M73 82Q81 76 90 82M121 82Q113 76 104 82" />
        <path className="ink-i ink-n" d="M77 81Q82 78 87.5 81Q88 91 82.3 91Q76.5 91 77 81ZM117 81Q112 78 106.5 81Q106 91 111.7 91Q117.5 91 117 81Z" />
        <path className="ink-k" d="M80.5 82.500a1.9 1.9 0 1 0 .1 0M110 82.500a1.9 1.9 0 1 0 .1 0" />
        <path className="ink-t" d="M98 94L95.5 100L99 101M71 98L74 93M75 100L78 95M117 100L120 95M121 98L124 93" />
        <path className="ink-s" d="M87 107Q98 115 108 105" />
        <path className="ink-i ink-lock" d="M67 104Q58 98 55 90Q60 92 63 89Q50 86 46 74Q53 78 57 75Q43 68 40 54Q48 61 55 59Q46 46 50 33Q55 42 62 43Q60 26 72 16Q70 26 76 30Q82 14 99 9Q95 16 97 20Q110 8 128 13Q120 17 120 23Q136 22 146 35Q137 33 134 37Q150 44 153 60Q145 53 140 55Q150 68 147 83Q142 75 137 75Q141 88 134 101Q133 94 129 92Q129 99 127 104L126 84Q125 72 120 62Q121 72 117 79Q111 70 109 60Q109 68 106 74Q101 66 100 58Q101 76 96 90Q90 76 88 62Q86 70 81 74Q77 68 77 60Q76 72 72 80Q69 76 68 72Q69 88 67 104Z" />
        <path className="ink-hair" d="M58 41Q66 27 84 22Q77 36 78 57Q76 69 72 77Q69 72 69 63Q67 70 64 77Q61 70 62 60Q56 58 52 50Q58 49 58 41Z" />
        <path className="ink-t ink-x" d="M99 25Q94 38 97 53M112 23Q109 35 114 48M133 45Q137 54 135 66" />
        <g transform="rotate(-10 44 152)">
          <rect className="ink-w" x="6" y="127" width="76" height="50" rx="2" />
          <rect x="11" y="132" width="66" height="40" stroke="#e8702e" strokeWidth="5" strokeDasharray="8 18" strokeLinecap="butt" />
          <rect x="11" y="132" width="66" height="40" stroke="#5aa9f0" strokeWidth="5" strokeDasharray="8 18" strokeDashoffset="-13" strokeLinecap="butt" />
          <path className="ink-t" d="M15 136L44 157L73 136M15 168L36 152M73 168L52 152" />
          <path className="ink-o ink-s" d="M44 166C32 159 33 148 39.5 148C42.5 148 44 151 44 152.500C44 151 45.5 148 48.5 148C55 148 56 159 44 166Z" />
          <rect className="ink-edge" x="6" y="127" width="76" height="50" rx="2" />
        </g>
        <path className="ink-w ink-s" d="M96 172C98 160 92 151 83 150C76 149 69 152 65 156C62 160 66 163 70 161L76 159C71 161 66 164 67 168C68 171 72 170 76 168C72 171 71 175 74 177C78 182 92 182 96 172Z" />
      </>
    ),
    bits: <path className="ink-s" d="M206 62L212 53M210 75L218 71" />,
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
      <filter id="ink-fine" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="5" />
        <feDisplacementMap in="SourceGraphic" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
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
