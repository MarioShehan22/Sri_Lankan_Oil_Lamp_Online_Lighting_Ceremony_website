import { motion } from "framer-motion";

function DiyaSVG({ lit, size = 400 }) {
    const id = lit ? "lit" : "unlit";
    return (
        <svg
            viewBox="60 170 380 150"
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size * (150 / 380)}
            style={{ overflow: "visible", display: "block", margin: "0 auto" }}
        >
            <defs>
                <radialGradient id={`lampTop-${id}`} cx="42%" cy="32%" r="65%">
                    <stop offset="0%"   stopColor="#ffcc66" />
                    <stop offset="22%"  stopColor="#e89030" />
                    <stop offset="55%"  stopColor="#b85e10" />
                    <stop offset="80%"  stopColor="#7a3808" />
                    <stop offset="100%" stopColor="#3d1800" />
                </radialGradient>
                <radialGradient id={`lampSide-${id}`} cx="50%" cy="50%" r="60%">
                    <stop offset="0%"   stopColor="#d48028" />
                    <stop offset="45%"  stopColor="#a05018" />
                    <stop offset="80%"  stopColor="#6a2e08" />
                    <stop offset="100%" stopColor="#2e1000" />
                </radialGradient>
                <radialGradient id={`innerBowl-${id}`} cx="50%" cy="45%" r="58%">
                    <stop offset="0%"   stopColor="#6a3808" />
                    <stop offset="40%"  stopColor="#3d1e04" />
                    <stop offset="75%"  stopColor="#201000" />
                    <stop offset="100%" stopColor="#0a0400" />
                </radialGradient>
                <radialGradient id={`oilSheen-${id}`} cx="38%" cy="38%" r="55%">
                    <stop offset="0%"   stopColor="#c8902a" stopOpacity="0.55" />
                    <stop offset="60%"  stopColor="#7a4810" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#2a1000" stopOpacity="0.55" />
                </radialGradient>
                <radialGradient id={`baseGrad-${id}`} cx="50%" cy="35%" r="60%">
                    <stop offset="0%"   stopColor="#d48028" />
                    <stop offset="50%"  stopColor="#8a4010" />
                    <stop offset="100%" stopColor="#3d1800" />
                </radialGradient>
                <radialGradient id={`flBody-${id}`} cx="50%" cy="82%" r="55%">
                    <stop offset="0%"   stopColor="#fffde0" />
                    <stop offset="22%"  stopColor="#ffee60" />
                    <stop offset="52%"  stopColor="#ff8c00" />
                    <stop offset="80%"  stopColor="#cc2200" />
                    <stop offset="100%" stopColor="#880000" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`flCore-${id}`} cx="50%" cy="88%" r="48%">
                    <stop offset="0%"   stopColor="#ffffff" />
                    <stop offset="55%"  stopColor="#fff8e0" />
                    <stop offset="100%" stopColor="#ffe060" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`wickGlow-${id}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%"   stopColor="#ff8800" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#ff4400" stopOpacity="0"   />
                </radialGradient>
                <filter id={`fSoft-${id}`} x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="5" />
                </filter>
                <filter id={`fGlow-${id}`} x="-80%" y="-80%" width="260%" height="260%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
                    <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
                <filter id={`fShad-${id}`}>
                    <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="rgba(0,0,0,0.6)" />
                </filter>
            </defs>

            {/* Base pedestal */}
            <ellipse cx="250" cy="264" rx="52" ry="10" fill={`url(#baseGrad-${id})`} />
            <ellipse cx="250" cy="261" rx="52" ry="7"  fill={`url(#lampSide-${id})`} />
            <path d="M220 259 Q218 249 222 245 L278 245 Q282 249 280 259Z" fill={`url(#lampSide-${id})`} />

            {/* Body */}
            <ellipse cx="250" cy="245" rx="165" ry="23" fill={`url(#lampSide-${id})`} />
            <path
                d="M88 217 Q82 227 85 242 Q88 254 95 257 Q172 267 250 267 Q328 267 405 257 Q412 254 415 242 Q418 227 412 217Z"
                fill={`url(#lampSide-${id})`}
                filter={`url(#fShad-${id})`}
            />

            {/* Ridges */}
            <path d="M96 237 Q250 250 404 237"  fill="none" stroke="#c8702a" strokeWidth="2"   strokeOpacity="0.45" />
            <path d="M106 226 Q250 239 394 226" fill="none" stroke="#ffc060" strokeWidth="1"   strokeOpacity="0.3"  />
            <path d="M118 219 Q250 231 382 219" fill="none" stroke="#c8702a" strokeWidth="1.2" strokeOpacity="0.38" />

            {/* Rim */}
            <ellipse cx="250" cy="212" rx="168" ry="28" fill={`url(#lampTop-${id})`} />
            <ellipse cx="250" cy="210" rx="148" ry="22" fill={`url(#lampTop-${id})`} />
            <path d="M100 203 Q160 191 240 197 Q200 201 105 213Z" fill="rgba(255,220,120,0.4)" />
            <ellipse cx="250" cy="210" rx="168" ry="28" fill="none" stroke="#d4880a" strokeWidth="1.2" strokeOpacity="0.5"  />
            <ellipse cx="250" cy="208" rx="148" ry="21" fill="none" stroke="#ffc050" strokeWidth="0.8" strokeOpacity="0.38" />

            {/* Spout */}
            <path
                d="M234 211 Q237 216 240 221 Q244 227 250 229 Q256 227 260 221 Q263 216 266 211 Q258 208 250 208 Q242 208 234 211Z"
                fill={`url(#lampSide-${id})`}
            />

            {/* Oil bowl */}
            <ellipse cx="250" cy="202" rx="130" ry="20" fill={`url(#innerBowl-${id})`} />
            <ellipse cx="250" cy="200" rx="128" ry="18" fill={`url(#oilSheen-${id})`} />
            <ellipse cx="250" cy="199" rx="90"  ry="12" fill="none" stroke="rgba(200,140,40,0.2)" strokeWidth="1.2" />

            {/* Wick */}
            <path d="M250 228 Q250 212 250 197" fill="none" stroke="#2a1200" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="250" cy="195" rx="2.5" ry="3" fill="#6a3808" />
            {!lit && <ellipse cx="250" cy="194" rx="1.8" ry="2" fill="#c8903a" />}
            {!lit && <ellipse cx="250" cy="194" rx="5"   ry="3" fill="rgba(200,130,30,0.15)" />}

            {/* Flame */}
            {lit && (
                <g>
                    <ellipse
                        cx="250" cy="185" rx="35" ry="45"
                        fill={`url(#flBody-${id})`}
                        filter={`url(#fGlow-${id})`}
                        style={{ animation: "flBodyAnim 0.16s infinite alternate ease-in-out", transformOrigin: "250px 195px" }}
                    />
                    <path
                        d="M250 155 C242 163 239 174 241 183 C243 190 246 194 250 195 C254 194 257 190 259 183 C261 174 258 163 250 155Z"
                        fill={`url(#flCore-${id})`}
                        style={{ animation: "flCoreAnim 0.09s infinite alternate ease-in-out", transformOrigin: "250px 195px" }}
                    />
                    <ellipse
                        cx="250" cy="158" rx="3" ry="5"
                        fill="rgba(255,255,255,0.9)"
                        style={{ animation: "flCoreAnim 0.09s infinite alternate ease-in-out", transformOrigin: "250px 163px" }}
                    />
                    <ellipse cx="250" cy="191" rx="14" ry="6" fill={`url(#wickGlow-${id})`} opacity="0.75" />
                </g>
            )}
        </svg>
    );
}

function MiniDiya({ lit }) {
    return (
        <div style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "0.75rem",
            position: "relative",
        }}>
            <DiyaSVG lit={lit} size={90} />
            {lit && (
                <motion.div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse at 50% 50%, rgba(255,160,0,0.3), transparent 70%)",
                    }}
                    animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            )}
        </div>
    );
}

export default MiniDiya;