// A small line drawing of the waterfront, with the same registration marks as the plot.
const highRises = [
  [12, 178, 23],
  [29, 147, 25],
  [58, 157, 22],
  [78, 116, 26],
  [108, 89, 25],
  [137, 120, 26],
  [164, 72, 28],
  [196, 109, 27],
  [226, 132, 23],
  [255, 153, 25],
  [285, 135, 24],
  [470, 158, 34],
];

export function Skyline() {
  return (
    <svg
      className="skyline"
      viewBox="0 0 590 268"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id="windows" width="5" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 0H5M2 0V6" opacity=".45" strokeWidth=".7" />
        </pattern>
        <pattern id="floors" width="3" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 2H3" strokeWidth=".7" opacity=".6" />
        </pattern>
        <pattern id="sky" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".8" stroke="none" fill="currentColor" opacity=".24" />
        </pattern>
        <linearGradient id="skyline-fade">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".22" stopColor="white" />
          <stop offset=".90" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="waterfront">
          <rect width="590" height="268" stroke="none" fill="url(#skyline-fade)" />
        </mask>
      </defs>
      <g mask="url(#waterfront)">
        <rect width="590" y="8" height="213" fill="url(#sky)" stroke="none" />
        <path d="M61 78h11m-5.5-5.5v11M254 32h10m-5-5v10M514 58h10m-5-5v10" opacity=".45" />
        <g opacity=".68">
          {highRises.map(([x, y, width], i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path
                d={`M0 ${209 - y}V0L${width * 0.65} -4L${width} 1V${209 - y}Z`}
                fill="var(--background)"
              />
              <rect
                width={width * 0.65}
                height={209 - y}
                fill={i % 2 ? "url(#windows)" : "url(#floors)"}
              />
              <path d={`M${width * 0.65} -4V${209 - y} M${width * 0.84} 4V${209 - y}`} />
              {i % 3 === 0 && <path d="M4 -1V-7H12V-4M8 -7V-16" />}
            </g>
          ))}
        </g>
        <g strokeWidth="1" opacity=".85">
          <circle cx="506" cy="140" r="48" fill="var(--background)" />
          <circle cx="506" cy="140" r="45" />
          {Array.from({ length: 28 }, (_, i) => (
            <g key={i} transform={`rotate(${i * (360 / 28)} 506 140)`}>
              <path d="M506 140L501 95" strokeWidth=".65" opacity=".64" />
              <rect x="503" y="90" width="6" height="3.4" rx="1.5" fill="var(--background)" />
            </g>
          ))}
          <path d="M480 209L506 140L533 209H528L506 148L485 209Z" fill="var(--background)" />
          <circle cx="506" cy="140" r="4" fill="currentColor" />
        </g>
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${303 + 55 * i} 0)`}>
              <path d="M0 208Q17 166 15 78L49 76Q49 163 38 208Z" fill="var(--background)" />
              <path d="M7 208Q24 160 22 80L48 78Q48 163 37 208Z" fill="url(#floors)" />
              <path d="M21 79Q23 163 6 208M26 79Q28 163 12 208M43 78Q43 165 32 208" strokeWidth=".85" />
              <path d="M15 78L15 163M49 78L57 208" />
            </g>
          ))}
          <path
            d="M285 67Q364 59 458 62L495 59Q490 76 453 79L323 81Q303 82 285 67Z"
            fill="var(--background)"
          />
          <path d="M291 71Q412 65 493 63M297 75L485 69M308 78L475 74" strokeWidth=".8" />
          <path d="M306 64V60L324 58V64M345 62V58L389 57V62M416 62V54H444V62M450 61V56H461V61" />
        </g>
        <g fill="var(--background)">
          <path d="M45 208V184H85V205H104V177H154V207H174V187H205V208H220V187H261V209Z" />
          <path
            d="M50 191H82M50 195H82M50 199H82M109 182H150M109 186H150M109 190H150M109 194H150M109 198H150M109 202H150M177 192H202M177 196H202M177 200H202"
            opacity=".68"
          />
          <path d="M260 204L248 197Q231 183 228 161L251 165L242 145L263 154L269 136L286 152L305 143L302 162L325 154Q325 179 299 198L295 206Z" />
          <path d="M228 161Q253 167 269 202M242 145Q260 168 269 202M263 154L271 201M269 136L277 200M286 152L282 201M305 143L287 201M325 154Q297 169 289 202M249 195Q259 190 275 201Q291 193 304 195" />
          <path d="M225 208L253 202H306L338 208Z" />
          <path d="M317 206Q403 184 474 201T589 206V212H317Z" />
          <path d="M330 206Q396 194 472 204T582 207M350 203L353 211M413 202V211M472 204V211M516 208V211" />
        </g>
        <path d="M9 210H583M55 216H224M241 216H347M365 216H561" />
        <path
          d="M12 221h108m29 0h43m9 0h80m40 0h63m8 0h77m24 0h38M52 226h39m20 0h38m49 0h24m20 0h90m48 0h51m12 0h92M129 232h77m18 0h45m28 0h78m33 0h58M61 239h111m85 0h57m40 0h42m29 0h70M166 246h66m55 0h15m23 0h33m41 0h52M243 253h36m48 0h73M351 259h16"
          opacity=".45"
          strokeWidth=".9"
        />
      </g>
    </svg>
  );
}
