const DOODLES = {
  reading: [
    <g key="glasses" transform="rotate(-7 172 38)">
      <path d="M134 38L117 25Q109 20 107 31M214 38L232 24Q240 19 242 30" />
      <circle className="doodle-p" cx="152" cy="40" r="18" />
      <circle className="doodle-p" cx="196" cy="40" r="18" />
      <path d="M169 35Q174 28 179 35M143 40Q144 32 151 30M187 40Q188 32 195 30" />
    </g>,
    <g key="book">
      <path className="doodle-p" d="M38 100L29 102L27 174C64 166 98 168 112 179Q120 185 128 179C142 168 176 166 213 174L211 102L202 100Z" />
      <path className="doodle-p" d="M120 98C104 85 72 82 42 90L38 162C70 154 102 157 120 171Z" />
      <path className="doodle-p" d="M120 98C136 85 168 82 198 90L202 162C170 154 138 157 120 171Z" />
      <path d="M57 105Q82 101 106 112M56 119Q81 115 106 126M55 133Q72 130 90 135" />
      <path d="M137 108V146Q160 138 187 142M143 136L153 124L161 129L171 110L183 105" />
    </g>,
    <g key="mug">
      <path d="M273 128C293 123 293 155 270 153" />
      <path className="doodle-p" d="M227 119L231 168C233 178 267 178 269 168L273 119Z" />
      <ellipse className="doodle-p" cx="250" cy="119" rx="23" ry="6.5" />
      <path d="M241 102C234 94 248 88 241 77M258 102C251 94 265 88 258 77" />
      <path d="M241 125L240 139" />
      <path className="doodle-p" d="M234 139H247V154H234Z" />
    </g>,
  ],
  writing: [
    <g key="page">
      <path className="doodle-p" d="M48 46L142 34L160 160L66 174Z" />
      <path d="M65 64q5-9 10-1t10-2t10-1t10-2t10-1" />
      <path d="M68 84q5-9 10-1t10-2t10-1M112 80q5-9 10-1t10-2" />
      <path d="M71 104q5-9 10-1t10-2t10-1t10-2M68 106L114 94M71 96L116 102" />
      <path d="M74 126q5-9 10-1t10-2t10-1t10-2t10-1" />
    </g>,
    <g key="pencil" transform="translate(131 121) rotate(-42)">
      <path className="doodle-p" d="M0 0L27 -11H106V11H27Z" />
      <path d="M27 -11Q32 -7 27 -4Q33 0 27 4Q32 7 27 11M32 -4H106M32 4H106" />
      <path className="doodle-i" d="M0 0L9 -3.5V3.5Z" />
      <path className="doodle-p" d="M106 -11H119V11H106Z" />
      <path className="doodle-p" d="M119 -11H127Q137 0 127 11H119Z" />
    </g>,
    <g key="bin">
      <path className="doodle-p" d="M224 140C214 130 216 114 229 112C232 101 248 99 252 109C266 107 274 120 266 130L268 140Z" />
      <path d="M229 112Q237 114 236 122M252 109Q243 114 247 123M222 127Q230 124 233 130M266 130Q257 126 253 132" />
      <path className="doodle-p" d="M212 136L221 182H269L278 136Z" />
      <path d="M228 142L240 176M246 142L259 176M262 142L267 158M262 142L250 176M244 142L231 176M227 142L223 158" />
      <ellipse className="doodle-p" cx="245" cy="137" rx="34" ry="5.5" />
    </g>,
    <g key="miss">
      <path className="doodle-p" d="M176 180C168 174 171 163 180 164C183 156 196 157 197 165C205 168 204 181 195 182C191 187 180 187 176 180Z" />
      <path d="M180 164Q187 167 185 173M197 165Q190 168 192 175M176 180Q182 176 187 181" />
    </g>,
  ],
  projects: [
    <g key="computer">
      <path className="doodle-p" d="M48 44Q48 36 56 36H160Q168 36 168 44V124Q168 132 160 132H56Q48 132 48 124Z" />
      <path className="doodle-p" d="M60 50Q108 45 156 50Q160 82 156 112Q108 117 60 112Q56 82 60 50Z" />
      <path d="M76 68L88 78L76 88M96 90H114M144 123H156" />
      <path className="doodle-p" d="M84 132H132L138 146H78Z" />
      <path className="doodle-p" d="M44 156H172L182 178H34Z" />
      <path d="M54 164H162M50 171H66M76 171H140M150 171H166" />
    </g>,
    <g key="bulb">
      <path className="doodle-p" d="M222 92C222 80 208 74 208 54C208 36 221 26 236 26C251 26 264 36 264 54C264 74 250 80 250 92Z" />
      <path d="M229 90L226 60L236 68L246 60L243 90M224 99H248M227 106H245M232 112H240" />
      <path d="M194 42L186 38M196 66L188 70M278 42L286 38M276 66L284 70M236 14V10" />
    </g>,
    <g key="driver" transform="rotate(-14 240 160)">
      <path className="doodle-p" d="M200 150H232Q238 150 238 156V164Q238 170 232 170H200Q192 160 200 150Z" />
      <path d="M203 157H231M203 163H231" />
      <path className="doodle-p" d="M238 156H274L282 153V167L274 164H238Z" />
    </g>,
  ],
  resources: [
    <g key="links" transform="rotate(-24 94 50)">
      <rect className="doodle-l" x="44" y="34" width="56" height="32" rx="16" />
      <rect className="doodle-lp" x="44" y="34" width="56" height="32" rx="16" />
      <rect className="doodle-l" x="84" y="34" width="56" height="32" rx="16" />
      <rect className="doodle-lp" x="84" y="34" width="56" height="32" rx="16" />
      <path className="doodle-l" d="M84 34A16 16 0 0 1 100 50" />
      <path className="doodle-lp" d="M83 34H84A16 16 0 0 1 100 50V51" />
    </g>,
    <g key="map">
      <path className="doodle-p" d="M30 108L74 94L118 108L162 94V168L118 182L74 168L30 182Z" />
      <path d="M74 94V168M118 108V182" />
      <path strokeDasharray="5 7" d="M43 162C52 134 74 156 88 138S112 132 130 142" />
      <path d="M136 137L148 149M148 136L136 150" />
      <path className="doodle-p" d="M50 138C38 124 39 108 50 108C61 108 62 124 50 138Z" />
      <circle cx="50" cy="118" r="3" />
    </g>,
    <g key="wrench" transform="translate(252 52) rotate(32)">
      <path className="doodle-p" d="M-8 -24V-7L0 -1L8 -7V-24C26 -18 29 6 10 18V100C10 115 -10 115 -10 100V18C-29 6 -26 -18 -8 -24Z" />
      <path d="M0 32V78" />
      <circle cx="0" cy="98" r="3.5" />
    </g>,
    <g key="nut">
      <path className="doodle-p" d="M236 160L248 148L265 152L270 168L258 180L241 176Z" />
      <circle cx="253" cy="164" r="7" />
    </g>,
  ],
};

export default function Doodle({ name }) {
  return (
    <svg className="doodle rise" viewBox="16 8 278 182" aria-hidden="true">
      {DOODLES[name].map((art) => (
        <g key={art.key} className="doodle-item">{art}</g>
      ))}
    </svg>
  );
}
