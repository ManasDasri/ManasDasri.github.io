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
    box: [12, 4, 206, 192],
    art: (
      <>
        <g className="ink-arm">
          <path className="ink-w" transform="translate(180 82) rotate(7)" d="M-11 28C-12 17 -14 11 -19 5C-23 0 -27 -4 -25 -8C-23 -12 -18 -10 -15 -6L-11 -1L-14 -27C-15 -34 -7 -35 -6 -28L-3 -8L-2 -33C-2 -40 7 -40 7 -33L6 -8L12 -29C14 -35 21 -33 20 -27L15 -4L22 -18C25 -24 32 -20 29 -14C26 -2 20 12 13 28Z" />
          <path className="ink-d" transform="translate(180 82) rotate(7)" d="M29 -14C26 -2 20 12 13 28H3C12 16 18 2 21 -12L26 -20Z" />
          <path className="ink-t" transform="translate(180 82) rotate(7)" d="M-11 -1Q-7 4 -8 10M-1 12Q5 8 14 8" />
          <path className="ink-i" d="M166 108L191 111C192 130 194 156 190 178C186 187 160 187 154 178C154 156 160 132 166 108Z" />
          <path className="ink-hair" d="M186 119C187 138 187 156 184 172C189 160 190 138 189 119Z" />
          <path className="ink-t ink-x" d="M166 117Q178 122 191 120M170 134Q164 150 163 168" />
        </g>
        <path className="ink-i" d="M50 180C50 156 60 146 80 140H120C142 144 156 158 158 180Z" />
        <path className="ink-t ink-x" d="M134 152C142 160 146 170 146 180M96 158Q108 160 118 156" />
        <path className="ink-w" d="M68 78C60 74 59 86 64 93C66 97 70 97 71 94ZM127 78C135 74 136 86 131 93C129 97 125 97 124 94Z" />
        <path className="ink-w" d="M67 64C66 86 69 100 77 109C85 118 93 125 98 125C103 125 111 118 118 109C126 100 129 86 128 64L122 44H72Z" />
        <path className="ink-d" d="M128 66C128 92 117 112 95 124C103 127 111 118 118 109C126 100 129 86 128 66ZM68 62H127L126 76L118 84L109 77L98 94L85 77L74 85L69 78Z" />
        <path className="ink-i" d="M77 116C86 129 110 129 119 116L123 145C109 155 86 155 73 145Z" />
        <path className="ink-t ink-x" d="M77 126C88 135 107 135 118 126M76 143C88 150 108 150 120 143" />
        <path className="ink-i ink-n" d="M77.5 83H89.500C90 90 87 93.5 83.5 93.500C80 93.5 77 90 77.5 83ZM107 83H119C119.5 90 116.5 93.5 113 93.500C109.5 93.5 106.5 90 107 83Z" />
        <path d="M72 86C77 80 87 80 92 85M124 86C119 80 109 80 104 85" />
        <path className="ink-k" d="M80.8 85.500h3.200v3.200h-3.200ZM110.3 85.500h3.200v3.200h-3.200Z" />
        <path className="ink-t" d="M98.5 97L96.5 103L99.5 104M91 112Q99 116 108 109" />
        <path className="ink-i ink-lock" d="M67 104Q58 98 55 90Q60 92 63 89Q50 86 46 74Q53 78 57 75Q43 68 40 54Q48 61 55 59Q46 46 50 33Q55 42 62 43Q60 26 72 16Q70 26 76 30Q82 14 99 9Q95 16 97 20Q110 8 128 13Q120 17 120 23Q136 22 146 35Q137 33 134 37Q150 44 153 60Q145 53 140 55Q150 68 147 83Q142 75 137 75Q141 88 134 101Q133 94 129 92Q129 99 127 104L126 84Q125 72 120 62Q121 72 117 79Q111 70 109 60Q109 68 106 74Q101 66 100 58Q101 76 96 90Q90 76 88 62Q86 70 81 74Q77 68 77 60Q76 72 72 80Q69 76 68 72Q69 88 67 104Z" />
        <path className="ink-hair" d="M58 41Q66 27 84 22Q77 36 78 57Q76 69 72 77Q69 72 69 63Q67 70 64 77Q61 70 62 60Q56 58 52 50Q58 49 58 41ZM122 33Q134 40 140 52Q135 52 133 58Q130 44 122 33Z" />
        <path className="ink-k" d="M100 22Q91 38 96 56Q96 40 100 22ZM112 22Q106 36 112 50Q110 36 112 22ZM70 34Q64 42 66 54Q66 43 70 34Z" />
        <path className="ink-i" d="M62 142C44 146 30 158 23 172C18 184 26 191 40 191L118 188C124 183 124 172 118 167L64 169C68 158 68 150 62 142Z" />
        <path className="ink-t ink-x" d="M67 152C68 160 66 165 62 169L116 167M34 170Q42 178 54 179M110 171Q113 178 111 185" />
        <path className="ink-w" d="M119 168C130 165 141 167 147 173C151 177 149 182 144 181C147 186 143 190 138 187C138 192 133 193 129 189C126 190 122 189 119 187C123 181 123 174 119 168Z" />
        <path className="ink-t" d="M144 181Q139 180 135 177M138 187Q133 185 130 181" />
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
