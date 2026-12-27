// Projeção oblíqua da loja. O setor amarelo representa um único enquadramento.
function Fixture({ x, y, counter = false }: { x: number; y: number; counter?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke="#20262a" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M-57 3 19 42 59 21 0 -9Z" fill="#13191b" opacity=".21" stroke="none" />
      <path d="M-55 -42v42l76 39V-3Z" fill="#9ca6a5" />
      <path d="M21 -3v42l37 -19v-42Z" fill="#606c72" />
      <path d="M-55 -42l37 -19 76 39L21 -3Z" fill="#f9f9ed" />
      {counter ? (
        <>
          <path d="M-54 -33 21 5 58 -14" stroke="#ffd100" strokeWidth="5" fill="none" />
          <path d="M-23 -39l16 -8 24 12 -16 8Z" fill="#545f60" />
          <path d="M-2 -37v-20" strokeWidth="6" />
          <path d="M-23 -79l42 21v28L-23 -51Z" fill="#343d44" />
          <path d="M-19 -73l34 17v19l-34 -17Z" fill="#81979b" />
          <path d="M5 -26l10 -5 22 11 -10 5Z" fill="#283036" />
        </>
      ) : (
        <>
          {[0, 15, 30].map((d) => (
            <g key={d} transform={`translate(${d * 1.5} ${d * 0.77})`}>
              <path d="M-45 -58v16l20 10v-16Z" fill="#626f71" />
              <path d="M-25 -48v16l24 -12v-16Z" fill="#37464a" />
              <path d="M-45 -58l24 -12 20 10 -24 12Z" fill={d === 15 ? "#ffd100" : "#f6f6eb"} />
            </g>
          ))}
          <path d="M-55 -23l76 39L58 -3" fill="none" />
        </>
      )}
    </g>
  );
}

export function Store() {
  return (
    <svg className="plan" viewBox="0 0 680 470" role="img" aria-labelledby="plan-title plan-desc">
      <title id="plan-title">Planta da loja em perspectiva</title>
      <desc id="plan-desc">
        Uma câmera voltada para parte do corredor entre a entrada e o caixa. O setor amarelo mostra
        um exemplo de campo de visão.
      </desc>
      <defs>
        <pattern id="tiles" width="96" height="50" patternUnits="userSpaceOnUse">
          <path
            d="M0 25 48 0 96 25 48 50Z"
            fill="none"
            stroke="#474f52"
            strokeWidth="1"
            opacity=".35"
          />
        </pattern>
        <linearGradient id="floor" x2=".3" y2="1">
          <stop stopColor="#939e9e" />
          <stop offset="1" stopColor="#f5f6ec" />
        </linearGradient>
        <linearGradient id="light" x2=".2" y2="1">
          <stop stopColor="#fff7c5" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffd100" stopOpacity=".34" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2=".7">
          <stop stopColor="#e8f4f5" stopOpacity=".64" />
          <stop offset="1" stopColor="#536a76" stopOpacity=".44" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#a8bbbd" strokeWidth="1" opacity=".42">
        <path d="M4 252 400 457M257 456 672 244M17 318 593 18M65 5 665 316" strokeDasharray="4 6" />
        <path d="M39 154V327M626 152V324M331 5V451" strokeDasharray="2 5" />
      </g>
      <g stroke="#17191c" strokeWidth="2" strokeLinejoin="round">
        <path fill="#626f73" d="M47 274v16l286 148v-17Z" />
        <path fill="#3a464d" d="M333 421v17l283 -148v-16Z" />
        <path className="floor" fill="url(#floor)" d="M47 274 330 126 616 274 333 421Z" />
        <path fill="url(#tiles)" d="M47 274 330 126 616 274 333 421Z" />
        <path fill="#c3cccc" d="M47 274v-95L330 31v95Z" />
        <path fill="#95a1a4" d="M330 31v95l286 148v-95Z" />
        <path fill="#f4f6ee" d="M38 174 330 21 626 174 616 179 330 31 47 179Z" />
        <path fill="#879397" d="M38 174v95l9 5v-95Z" />
        <path fill="#dbe1df" d="M626 174v95l-10 5v-95Z" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${70 + i * 68} ${179 - i * 35.5}) skewY(-27.6)`}>
            <path d="M0 0H63V66H0Z" fill="#465155" />
            {[0, 1, 2].map((j) => (
              <g key={j} transform={`translate(0 ${j * 21})`}>
                {[0, 1, 2, 3].map((k) => (
                  <rect
                    key={k}
                    x={4 + 14 * k}
                    y={k % 2 ? 4 : 7}
                    width="11"
                    height={k % 2 ? 15 : 12}
                    fill={(k + j + i) % 5 ? "#bac3bf" : "#ffd100"}
                    strokeWidth="1"
                  />
                ))}
                <path d="M0 20H63" stroke="#eef2ec" strokeWidth="3" />
              </g>
            ))}
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${385 + 72 * i} ${78 + 37.2 * i}) skewY(27.35)`}>
            <path d="M0 0H68V67H0Z" fill="#475760" />
            <path d="M3 3h62v61H3Z" fill="url(#glass)" />
            <path d="M15 62 38 4M23 62 46 4" stroke="white" opacity=".36" strokeWidth="3" />
          </g>
        ))}
        <Fixture x={177} y={252} />
        <Fixture x={262} y={210} />
        <Fixture x={492} y={253} counter />
        <path
          d="M58 270 144 315M244 367 331 412 603 270"
          fill="none"
          strokeWidth="7"
          stroke="#424d51"
        />
        <path d="M333 417v-43L611 229v43Z" fill="url(#glass)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${334 + i * 69} ${374 - i * 36}v41`}
            strokeWidth="4"
            stroke="#cdd6d7"
          />
        ))}
        <path d="M47 274v-46l101 53v45ZM240 374v-46l93 48v45Z" fill="url(#glass)" />
        <path
          d="M47 228 148 281v45M240 374v-46l93 48 283-148"
          fill="none"
          stroke="#eef1ee"
          strokeWidth="4"
        />
        <path d="M148 326l66 -34M240 374l-92 -48" strokeDasharray="6 5" fill="none" />
        <path d="M147 326v-50l67 -34v50Z" fill="url(#glass)" stroke="#424e53" />
        <path d="M155 319v-38l51 -26" stroke="#edf4ef" fill="none" />
      </g>
      <g className="beam">
        <path
          d="M332 99 202 312Q296 395 452 315Z"
          fill="url(#light)"
          stroke="#ffda00"
          strokeWidth="2"
        />
        <path
          d="M202 312Q295 241 452 315"
          stroke="#ffd100"
          strokeWidth="2"
          strokeDasharray="5 5"
          fill="#ffd100"
          fillOpacity=".23"
        />
        <path className="scan" d="M332 99 295 359" stroke="#fff9ac" strokeWidth="2.5" />
      </g>
      <g stroke="#17191c" strokeWidth="2.5">
        <path d="M330 32v36" strokeWidth="9" />
        <path d="M330 32v36" strokeWidth="4" stroke="#f6f8ec" />
        <path d="M297 72a33 17 0 0 1 66 0v16a33 17 0 0 1-66 0Z" fill="#e9efec" />
        <ellipse cx="330" cy="72" rx="33" ry="15" fill="#fff" />
        <path d="M306 91a24 24 0 0 0 48 0q-24 11-48 0" fill="#263038" />
        <circle cx="329" cy="103" r="9" fill="#ffd100" />
        <circle cx="329" cy="103" r="4" fill="#15191b" />
      </g>
      <g stroke="#ffd100" strokeWidth="1.6" fill="none">
        <path d="M293 67 257 31H144M505 191l36 -64h102M185 355l-33 35H48" />
      </g>
      <g fill="#ffd100">
        <circle cx="293" cy="67" r="4" />
        <circle cx="505" cy="191" r="4" />
        <circle cx="185" cy="355" r="4" />
      </g>
      <g fill="white" fontSize="19" fontWeight="700" letterSpacing="2">
        <text x="145" y="22">
          CÂMERA
        </text>
        <text x="558" y="117">
          CAIXA
        </text>
        <text x="48" y="414">
          ENTRADA
        </text>
      </g>
    </svg>
  );
}
