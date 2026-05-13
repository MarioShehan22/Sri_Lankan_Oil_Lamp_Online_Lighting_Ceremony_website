function DiyaSVG({ lit, size = 400 }) {
    return (
        <svg
            viewBox="0 0 500 310"
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            style={{ overflow: "visible" }}
        >
            <defs>
                <radialGradient id="lampTop" cx="42%" cy="32%" r="65%">
                    <stop offset="0%"   stopColor="#ffcc66" />
                    <stop offset="22%"  stopColor="#e89030" />
                    <stop offset="55%"  stopColor="#b85e10" />
                    <stop offset="80%"  stopColor="#7a3808" />
                    <stop offset="100%" stopColor="#3d1800" />
                </radialGradient>
                <radialGradient id="lampSide" cx="50%" cy="50%" r="60%">
                    <stop offset="0%"   stopColor="#d48028" />
                    <stop offset="45%"  stopColor="#a05018" />
                    <stop offset="80%"  stopColor="#6a2e08" />
                    <stop offset="100%" stopColor="#2e1000" />
                </radialGradient>
                <radialGradient id="innerBowl" cx="50%" cy="45%" r="58%">
                    <stop offset="0%"   stopColor="#6a3808" />
                    <stop offset="40%"  stopColor="#3d1e04" />
                    <stop offset="75%"  stopColor="#201000" />
                    <stop offset="100%" stopColor="#0a0400" />
                </radialGradient>
                <radialGradient id="oilSheen" cx="38%" cy="38%" r="55%">
                    <stop offset="0%"   stopColor="#c8902a" stopOpacity="0.55" />
                    <stop offset="60%"  stopColor="#7a4810" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2a1000" stopOpacity="0.55" />
                </radialGradient>
                <radialGradient id="baseGrad" cx="50%" cy="35%" r="60%">
                    <stop offset="0%"   stopColor="#d48028" />
                    <stop offset="50%"  stopColor="#8a4010" />
                    <stop offset="100%" stopColor="#3d1800" />
                </radialGradient>
                <radialGradient id="flGlow" cx="50%" cy="80%" r="56%">
                    <stop offset="0%"   stopColor="#fff5b0" stopOpacity="0.95" />
                    <stop offset="30%"  stopColor="#ffc000" stopOpacity="0.7"  />
                    <stop offset="65%"  stopColor="#ff5500" stopOpacity="0.4"  />
                    <stop offset="100%" stopColor="#cc1500" stopOpacity="0"    />
                </radialGradient>
                <radialGradient id="flBody" cx="50%" cy="82%" r="55%">
                    <stop offset="0%"   stopColor="#fffde0" />
                    <stop offset="22%"  stopColor="#ffee60" />
                    <stop offset="52%"  stopColor="#ff8c00" />
                    <stop offset="80%"  stopColor="#cc2200" />
                    <stop offset="100%" stopColor="#880000" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="flMid" cx="50%" cy="84%" r="52%">
                    <stop offset="0%"   stopColor="#ffffff" />
                    <stop offset="20%"  stopColor="#fffde0" />
                    <stop offset="50%"  stopColor="#ffcc00" />
                    <stop offset="80%"  stopColor="#ff5500" />
                    <stop offset="100%" stopColor="#cc2200" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="flCore" cx="50%" cy="88%" r="48%">
                    <stop offset="0%"   stopColor="#ffffff" />
                    <stop offset="55%"  stopColor="#fff8e0" />
                    <stop offset="100%" stopColor="#ffe060" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="flTip" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%"   stopColor="#cc2200" stopOpacity="0.85" />
                    <stop offset="45%"  stopColor="#ff4400" stopOpacity="0.6"  />
                    <stop offset="100%" stopColor="#ff8800" stopOpacity="0"    />
                </linearGradient>
                <radialGradient id="wickGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%"   stopColor="#ff8800" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ff4400" stopOpacity="0"   />
                </radialGradient>
                <filter id="fSoft" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id="fGlow" x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
                    <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id="fShad">
                    <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="rgba(0,0,0,0.65)" />
                </filter>
            </defs>

            {/* Drop shadow */}
            <ellipse cx="250" cy="272" rx="155" ry="18" fill="rgba(0,0,0,0.5)" filter="url(#fSoft)" />

            {/* Base pedestal */}
            <ellipse cx="250" cy="264" rx="52" ry="10" fill="url(#baseGrad)" />
            <ellipse cx="250" cy="261" rx="52" ry="7"  fill="url(#lampSide)" />
            <ellipse cx="250" cy="259" rx="44" ry="5"  fill="url(#baseGrad)" />
            <path d="M220 259 Q218 249 222 245 L278 245 Q282 249 280 259Z" fill="url(#lampSide)" />
            <path d="M222 245 Q250 249 278 245" fill="none" stroke="#e89030" strokeWidth="0.8" strokeOpacity="0.4" />

            {/* Body */}
            <ellipse cx="250" cy="245" rx="165" ry="23" fill="url(#lampSide)" />
            <path
                d="M88 217 Q82 227 85 242 Q88 254 95 257 Q172 267 250 267 Q328 267 405 257 Q412 254 415 242 Q418 227 412 217Z"
                fill="url(#lampSide)" filter="url(#fShad)"
            />

            {/* Ridges */}
            <path d="M 96 237 Q 250 250 404 237" fill="none" stroke="#c8702a" strokeWidth="2.5" strokeOpacity="0.45" />
            <path d="M106 226 Q 250 239 394 226" fill="none" stroke="#ffc060" strokeWidth="1.2" strokeOpacity="0.3"  />
            <path d="M118 219 Q 250 231 382 219" fill="none" stroke="#c8702a" strokeWidth="1.5" strokeOpacity="0.38" />

            {/* Rim */}
            <ellipse cx="250" cy="212" rx="168" ry="28" fill="url(#lampTop)" />
            <ellipse cx="250" cy="210" rx="148" ry="22" fill="url(#lampTop)" />
            <path d="M100 203 Q160 191 240 197 Q200 201 105 213Z" fill="rgba(255,220,120,0.45)" />
            <path d="M115 197 Q170 187 250 193" fill="none" stroke="rgba(255,220,120,0.5)" strokeWidth="3" />
            <ellipse cx="250" cy="210" rx="168" ry="28" fill="none" stroke="#d4880a" strokeWidth="1.5" strokeOpacity="0.55" />
            <ellipse cx="250" cy="208" rx="148" ry="21" fill="none" stroke="#ffc050" strokeWidth="1"   strokeOpacity="0.4"  />
            <ellipse cx="250" cy="206" rx="132" ry="18" fill="none" stroke="#d4880a" strokeWidth="0.8" strokeOpacity="0.38" />

            {/* Spout */}
            <path
                d="M234 211 Q237 216 240 221 Q244 227 250 229 Q256 227 260 221 Q263 216 266 211 Q258 208 250 208 Q242 208 234 211Z"
                fill="url(#lampSide)"
            />
            <path
                d="M234 211 Q237 216 240 221 Q244 227 250 229 Q256 227 260 221 Q263 216 266 211"
                fill="none" stroke="#c8702a" strokeWidth="1.2" strokeOpacity="0.65"
            />

            {/* Oil bowl */}
            <ellipse cx="250" cy="202" rx="130" ry="20" fill="url(#innerBowl)" />
            <ellipse cx="250" cy="200" rx="128" ry="18" fill="url(#oilSheen)" />
            <ellipse cx="250" cy="199" rx="90"  ry="12" fill="none" stroke="rgba(200,140,40,0.22)" strokeWidth="1.5" />
            <ellipse cx="250" cy="199" rx="55"  ry="8"  fill="none" stroke="rgba(200,140,40,0.16)" strokeWidth="1"   />
            <ellipse cx="225" cy="195" rx="28"  ry="7"  fill="rgba(200,140,40,0.1)" transform="rotate(-12,225,195)" />

            {/* Wick */}
            <path d="M250 228 Q250 221 250 212 Q250 203 250 197" fill="none" stroke="#2a1200" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="250" cy="197" rx="3"   ry="4" fill="#2a1200" />
            <ellipse cx="250" cy="195" rx="2.5" ry="3" fill="#6a3808" />
            <ellipse cx="250" cy="194" rx="1.8" ry="2" fill={lit ? "transparent" : "#c8903a"} />
            {!lit && <ellipse cx="250" cy="194" rx="5" ry="3" fill="rgba(200,130,30,0.15)" />}

            {/* Flame */}
            {lit && (
                <g>
                    <ellipse cx="250" cy="198" rx="70" ry="12" fill="rgba(255,160,30,0.2)" filter="url(#fSoft)" />
                    <ellipse cx="250" cy="158" rx="55" ry="72" fill="url(#flGlow)" filter="url(#fSoft)" opacity="0.85"
                             style={{ animation: "flGlowAnim 0.22s infinite alternate ease-in-out", transformOrigin: "50% 100%" }} />
                    <path
                        d="M250 118 C232 130 225 147 228 162 C231 174 238 181 250 184 C262 181 269 174 272 162 C275 147 268 130 250 118Z"
                        fill="url(#flBody)" filter="url(#fGlow)"
                        style={{ animation: "flBodyAnim 0.16s infinite alternate ease-in-out", transformOrigin: "250px 184px" }}
                    />
                    <path
                        d="M250 127 C238 139 233 152 236 165 C239 175 244 181 250 183 C256 181 261 175 264 165 C267 152 262 139 250 127Z"
                        fill="url(#flMid)" filter="url(#fGlow)"
                        style={{ animation: "flMidAnim 0.11s infinite alternate ease-in-out", transformOrigin: "250px 183px" }}
                    />
                    <path
                        d="M250 118 C246 123 244 130 246 137 C248 143 250 145 250 145 C250 145 252 143 254 137 C256 130 254 123 250 118Z"
                        fill="url(#flTip)" opacity="0.88"
                        style={{ animation: "flBodyAnim 0.16s infinite alternate ease-in-out", transformOrigin: "250px 145px" }}
                    />
                    <path
                        d="M250 136 C244 143 241 153 243 164 C245 172 247 178 250 180 C253 178 255 172 257 164 C259 153 256 143 250 136Z"
                        fill="url(#flCore)"
                        style={{ animation: "flCoreAnim 0.09s infinite alternate ease-in-out", transformOrigin: "250px 180px" }}
                    />
                    <ellipse cx="250" cy="133" rx="4"   ry="7" fill="rgba(255,255,255,0.92)"
                             style={{ animation: "flCoreAnim 0.09s infinite alternate ease-in-out", transformOrigin: "250px 140px" }} />
                    <ellipse cx="250" cy="129" rx="2.5" ry="4" fill="#ffffff"
                             style={{ animation: "flCoreAnim 0.09s infinite alternate ease-in-out", transformOrigin: "250px 133px" }} />
                    <ellipse cx="250" cy="191" rx="18" ry="8" fill="url(#wickGlow)" opacity="0.75" />
                </g>
            )}
        </svg>
    );
}

export default DiyaSVG;