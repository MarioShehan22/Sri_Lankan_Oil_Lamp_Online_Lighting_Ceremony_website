import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "./config/firebaseConfig.js";
import {
    collection,
    doc,
    setDoc,
    onSnapshot,
} from "firebase/firestore";

// ── Guest list ──────────────────────────────────────────
const GUESTS = [
    { id: "g01", name: "Hon. Minister Rajapaksa",  title: "Chief Guest"     },
    { id: "g02", name: "Prof. Kumari Perera",       title: "Guest of Honour" },
    { id: "g03", name: "Dr. Nimal Silva",           title: "Guest of Honour" },
    { id: "g04", name: "Ven. Thero Gunaratana",     title: "Chief Prelate"   },
    { id: "g05", name: "Mrs. Dilrukshi Fernando",   title: "Guest of Honour" },
    { id: "g06", name: "Mr. Chaminda Jayawardena",  title: "Guest"           },
    { id: "g07", name: "Eng. Saman Wijesinghe",     title: "Special Guest"   },
    { id: "g08", name: "Dr. Malini Rathnayake",     title: "Guest of Honour" },
    { id: "g09", name: "Mr. Asanka Peris",          title: "Guest"           },
    { id: "g10", name: "Mrs. Ishara Senanayake",    title: "Special Invitee" },
    { id: "g11", name: "Prof. Lakshman Abeykoon",   title: "Chief Speaker"   },
    { id: "g12", name: "Mr. Ravindu Hettiarachchi", title: "Guest"           },
];

/* ═══════════════════════════════════════════════════════
   DIYA SVG
═══════════════════════════════════════════════════════ */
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

/* ═══════════════════════════════════════════════════════
   PARTICLES
═══════════════════════════════════════════════════════ */
function Particles() {
    const particles = Array.from({ length: 55 }, (_, i) => ({
        id: i,
        left:  `${Math.random() * 100}%`,
        top:   `${Math.random() * 100}%`,
        dur:   2 + Math.random() * 4,
        delay: Math.random() * 4,
        size:  Math.random() > 0.7 ? 3 : 2,
    }));
    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-amber-300"
                    style={{ left: p.left, top: p.top, width: p.size, height: p.size, opacity: 0 }}
                    animate={{ opacity: [0.05, 0.7, 0.05], scale: [1, 1.6, 1] }}
                    transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   SPARK BURST
═══════════════════════════════════════════════════════ */
function SparkBurst({ active }) {
    const sparks = Array.from({ length: 28 }, (_, i) => ({
        id:    i,
        dx:    (Math.random() - 0.5) * 110,
        dy:    -(25 + Math.random() * 90),
        size:  1.5 + Math.random() * 2.5,
        color: Math.random() > 0.45 ? "#ffd700" : Math.random() > 0.5 ? "#ff8c00" : "#ffffff",
        dur:   0.35 + Math.random() * 0.55,
        delay: Math.random() * 0.25,
    }));
    if (!active) return null;
    return (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 30 }}>
            {sparks.map((s) => (
                <motion.div
                    key={s.id}
                    className="absolute rounded-full"
                    style={{
                        left: "50%", top: "63%",
                        width: s.size, height: s.size,
                        background: s.color,
                        marginLeft: -s.size / 2,
                        marginTop:  -s.size / 2,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{ x: s.dx, y: s.dy, opacity: 0, scale: 0 }}
                    transition={{ duration: s.dur, delay: s.delay, ease: "easeOut" }}
                />
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   SMOKE WISPS
═══════════════════════════════════════════════════════ */
function SmokeWisps({ active }) {
    if (!active) return null;
    const wisps = [
        { x: "47.5%", delay: 0,    dur: 2.1 },
        { x: "50.5%", delay: 0.7,  dur: 2.4 },
        { x: "45.5%", delay: 1.35, dur: 2.0 },
    ];
    return (
        <>
            {wisps.map((w, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        left: w.x, top: "28%", width: 5, height: 20,
                        background: "rgba(220,170,80,0.14)", zIndex: 20,
                    }}
                    animate={{ y: [0, -35, -65], scaleX: [1, 1.6, 0.6], opacity: [0.18, 0.08, 0] }}
                    transition={{ duration: w.dur, delay: w.delay, repeat: Infinity, ease: "easeOut" }}
                />
            ))}
        </>
    );
}

/* ═══════════════════════════════════════════════════════
   MINI DIYA (card icon)
═══════════════════════════════════════════════════════ */
function MiniDiya({ lit }) {
    return (
        <div className="w-20 h-12 mx-auto mb-3 relative">
            <DiyaSVG lit={lit} size={80} />
            {lit && (
                <motion.div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,160,0,0.35), transparent 70%)" }}
                    animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            )}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   GUEST CARD
═══════════════════════════════════════════════════════ */
function GuestCard({ guest, isLit, onClick, index }) {
    const corners = [
        "top-1.5 left-1.5 border-t border-l",
        "top-1.5 right-1.5 border-t border-r",
        "bottom-1.5 left-1.5 border-b border-l",
        "bottom-1.5 right-1.5 border-b border-r",
    ];
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onClick}
            className="relative cursor-pointer rounded-sm overflow-hidden"
            style={{
                background: isLit
                    ? "linear-gradient(145deg,rgba(80,38,4,0.97),rgba(40,18,2,0.99))"
                    : "linear-gradient(145deg,rgba(38,20,3,0.96),rgba(18,9,1,0.98))",
                border: isLit
                    ? "1px solid rgba(200,146,42,0.7)"
                    : "1px solid rgba(200,146,42,0.22)",
                boxShadow: isLit
                    ? "0 0 25px rgba(200,120,0,0.25), 0 8px 30px rgba(0,0,0,0.4)"
                    : "0 4px 20px rgba(0,0,0,0.3)",
                padding: "1.5rem 1.25rem",
                textAlign: "center",
            }}
        >
            {corners.map((cls, i) => (
                <div
                    key={i}
                    className={`absolute w-4 h-4 ${cls} transition-opacity duration-300`}
                    style={{ borderColor: `rgba(200,146,42,${isLit ? "0.9" : "0.35"})` }}
                />
            ))}

            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 0%,rgba(255,175,50,0.08),transparent 65%)" }}
                animate={{ opacity: isLit ? 1 : 0 }}
                transition={{ duration: 0.6 }}
            />

            <AnimatePresence>
                {isLit && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="absolute top-2 right-2"
                        style={{ fontFamily: "'Cinzel',serif", fontSize: "0.55rem",
                            letterSpacing: "0.1em", color: "#f59e0b" }}
                    >
                        ✦ LIT
                    </motion.div>
                )}
            </AnimatePresence>

            <MiniDiya lit={isLit} />

            <div style={{ fontFamily: "'Cinzel',serif", fontSize: "0.88rem",
                letterSpacing: "0.05em", color: isLit ? "#fcd060" : "#f0c060",
                fontWeight: 600, lineHeight: 1.3 }}>
                {guest.name}
            </div>
            <div className="mt-1" style={{ fontFamily: "'Cormorant Garamond',serif",
                fontStyle: "italic", fontSize: "0.78rem",
                color: "rgba(254,248,232,0.38)" }}>
                {guest.title}
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════
   LAMP VIEW
═══════════════════════════════════════════════════════ */
function LampView({ guest, isLit, onLight, onBack }) {
    const [sparkKey,   setSparkKey]   = useState(0);
    const [showSparks, setShowSparks] = useState(false);
    const prevLit = useRef(isLit);

    useEffect(() => {
        if (!prevLit.current && isLit) {
            setSparkKey((k) => k + 1);
            setShowSparks(true);
            setTimeout(() => setShowSparks(false), 2000);
        }
        prevLit.current = isLit;
    }, [isLit]);

    const halos = [
        { w: 180, h: 100, color: "rgba(255,160,0,0.33)", dur: 2   },
        { w: 380, h: 200, color: "rgba(255,100,0,0.14)", dur: 2.6 },
        { w: 620, h: 330, color: "rgba(255,60,0,0.06)",  dur: 3.4 },
    ];

    return (
        <motion.div
            key="lamp-view"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Animated background */}
            <motion.div
                className="absolute inset-0"
                animate={{
                    background: isLit
                        ? "radial-gradient(ellipse at 50% 58%, #6a2e00 0%, #2a1000 28%, #0a0400 65%)"
                        : "radial-gradient(ellipse at 50% 60%, #180a00 0%, #080300 55%, #000 100%)",
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />

            {/* Mandala */}
            <svg
                className="absolute pointer-events-none"
                style={{ top:"50%", left:"50%", transform:"translate(-50%,-52%)", opacity: 0.04 }}
                width={580} viewBox="0 0 300 300"
            >
                <g fill="none" stroke="rgba(200,146,42,1)" strokeWidth="0.5">
                    {[148,120,90,60,30].map((r) => <circle key={r} cx="150" cy="150" r={r} />)}
                    <line x1="2"   y1="150" x2="298" y2="150" />
                    <line x1="150" y1="2"   x2="150" y2="298" />
                    <line x1="46"  y1="46"  x2="254" y2="254" />
                    <line x1="254" y1="46"  x2="46"  y2="254" />
                    <line x1="2"   y1="98"  x2="298" y2="202" />
                    <line x1="2"   y1="202" x2="298" y2="98"  />
                    <line x1="98"  y1="2"   x2="202" y2="298" />
                    <line x1="202" y1="2"   x2="98"  y2="298" />
                </g>
            </svg>

            {/* Halos */}
            {halos.map((h, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: h.w, height: h.h, top: "50%", left: "50%",
                        transform: "translate(-50%,-38%)",
                        background: `radial-gradient(ellipse, ${h.color} 0%, transparent 70%)`,
                    }}
                    animate={isLit
                        ? { scale: [1, 1.1, 1], opacity: [0.9, 0.6, 0.9] }
                        : { opacity: 0 }}
                    transition={{ duration: h.dur, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}

            {/* Back button */}
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                onClick={onBack}
                className="fixed top-5 left-5 z-50 px-4 py-2 uppercase transition-all duration-300"
                style={{
                    fontFamily: "'Cinzel',serif", fontSize: "0.6rem", letterSpacing: "0.25em",
                    color: "rgba(200,146,42,0.65)", border: "1px solid rgba(200,146,42,0.25)",
                    background: "rgba(10,4,0,0.85)",
                }}
                whileHover={{ borderColor: "#c8922a", color: "#c8922a" }}
            >
                ← Back
            </motion.button>

            {/* Guest welcome */}
            <motion.div
                className="relative z-10 text-center mb-8"
                initial={{ opacity: 0, y: -22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
        <span className="block mb-1" style={{
            fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
            fontSize: "0.9rem", letterSpacing: "0.24em", color: "rgba(200,146,42,0.65)",
        }}>
          Warmly welcoming
        </span>
                <motion.div
                    style={{
                        fontFamily: "'Cinzel',serif",
                        fontSize: "clamp(1.3rem,3vw,2.1rem)",
                        letterSpacing: "0.1em", color: "#f0c060",
                    }}
                    animate={{
                        textShadow: isLit
                            ? ["0 0 50px rgba(255,200,80,0.6), 0 0 100px rgba(255,120,0,0.3)",
                                "0 0 70px rgba(255,200,80,0.8), 0 0 120px rgba(255,120,0,0.4)",
                                "0 0 50px rgba(255,200,80,0.6), 0 0 100px rgba(255,120,0,0.3)"]
                            : "0 0 30px rgba(255,200,80,0.25)",
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    {guest.name}
                </motion.div>
                <div className="mt-1" style={{
                    fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
                    fontSize: "0.85rem", color: "rgba(254,248,232,0.35)", letterSpacing: "0.08em",
                }}>
                    {guest.title}
                </div>
            </motion.div>

            {/* Lamp */}
            <motion.div
                className="relative z-10 select-none"
                initial={{ opacity: 0, scale: 0.82 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={!isLit ? { scale: 1.04, filter: "brightness(1.12)" } : {}}
                whileTap={!isLit ? { scale: 0.97 } : {}}
                onClick={!isLit ? onLight : undefined}
                style={{
                    cursor: isLit ? "default" : "pointer",
                    filter: isLit ? "drop-shadow(0 0 30px rgba(255,150,0,0.4))" : "none",
                    transition: "filter 1.5s ease",
                }}
            >
                <div className="relative" style={{ width: "min(420px,82vw)" }}>
                    <DiyaSVG lit={isLit} size={420} />
                    <SparkBurst key={sparkKey} active={showSparks} />
                    <SmokeWisps active={isLit} />
                </div>
            </motion.div>

            {/* Tap hint */}
            <motion.div
                className="relative z-10 mt-7 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <AnimatePresence mode="wait">
                    {!isLit ? (
                        <motion.p
                            key="tap"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: [0.3, 0.9, 0.3], y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                            style={{ fontFamily: "'Cinzel',serif", fontSize: "0.65rem",
                                letterSpacing: "0.35em", color: "rgba(200,146,42,0.5)",
                                textTransform: "uppercase" }}
                        >
                            Tap the lamp to light it
                        </motion.p>
                    ) : (
                        <motion.p
                            key="blessed"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            style={{ fontFamily: "'Cinzel',serif", fontSize: "0.6rem",
                                letterSpacing: "0.12em", color: "rgba(200,146,42,0.65)" }}
                        >
                            ✦ ශ්‍රී ලාංකිය ආලෝකය — May This Sacred Light Bless You ✦
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Flash */}
            <AnimatePresence>
                {showSparks && (
                    <motion.div
                        className="fixed inset-0 pointer-events-none"
                        style={{ background: "rgba(255,210,80,0.28)", zIndex: 200 }}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════
   HOME
═══════════════════════════════════════════════════════ */
function Home({ lampStates, onSelect }) {
    const litCount = Object.values(lampStates).filter(Boolean).length;

    return (
        <motion.div
            key="home"
            className="relative z-10 min-h-screen flex flex-col items-center"
            style={{ padding: "0 1.25rem 3rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Gold bar */}
            <div className="w-full mb-10" style={{
                height: 4,
                background: "linear-gradient(90deg,transparent,#c8922a,#ffd700,#c8922a,transparent)",
            }} />

            {/* Header */}
            <motion.div
                className="text-center"
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
        <span className="block mb-3" style={{
            fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
            fontSize: "0.95rem", letterSpacing: "0.28em", color: "rgba(200,146,42,0.75)",
        }}>
          ✦ ශ්‍රී ලාංකිය ආලෝක උළෙල ✦
        </span>
                <h1 style={{
                    fontFamily: "'Cinzel',serif", fontWeight: 400,
                    fontSize: "clamp(1.8rem,4.5vw,3rem)", letterSpacing: "0.13em",
                    color: "#f0c060", textShadow: "0 0 60px rgba(255,200,80,0.18)", lineHeight: 1.25,
                }}>
                    Oil Lamp Lighting<br />Ceremony
                </h1>
                <p className="mt-2" style={{
                    fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
                    fontSize: "1.05rem", color: "rgba(254,248,232,0.38)", letterSpacing: "0.08em",
                }}>
                    An ancient tradition of light &amp; blessing
                </p>
            </motion.div>

            {/* Divider */}
            <motion.div
                className="flex items-center gap-3 my-7"
                style={{ width: "100%", maxWidth: 580 }}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
            >
                <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg,transparent,#c8922a,transparent)" }} />
                <div className="w-2 h-2 rotate-45" style={{ background: "#c8922a", boxShadow: "0 0 8px #c8922a" }} />
                <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg,transparent,#c8922a,transparent)" }} />
            </motion.div>

            {/* Counter */}
            <AnimatePresence>
                {litCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="mb-5 px-5 py-2 rounded-sm"
                        style={{
                            border: "1px solid rgba(200,146,42,0.35)",
                            background: "rgba(80,38,4,0.3)",
                            fontFamily: "'Cinzel',serif", fontSize: "0.62rem",
                            letterSpacing: "0.25em", color: "rgba(200,146,42,0.7)",
                        }}
                    >
                        {litCount} / {GUESTS.length} lamps lit ✦
                    </motion.div>
                )}
            </AnimatePresence>

            <p className="mb-7" style={{
                fontFamily: "'Cinzel',serif", fontSize: "0.63rem",
                letterSpacing: "0.38em", color: "rgba(200,146,42,0.48)", textTransform: "uppercase",
            }}>
                Select your name to light the lamp
            </p>

            {/* Grid */}
            <div className="w-full" style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
                gap: "1.1rem", maxWidth: 900,
            }}>
                {GUESTS.map((guest, i) => (
                    <GuestCard
                        key={guest.id}
                        guest={guest}
                        isLit={!!lampStates[guest.id]}
                        onClick={() => onSelect(guest)}
                        index={i}
                    />
                ))}
            </div>

            <motion.p
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{
                    fontFamily: "'Cormorant Garamond',serif", fontStyle: "italic",
                    fontSize: "0.82rem", color: "rgba(254,248,232,0.2)", letterSpacing: "0.08em",
                }}
            >
                ආලෝකය ඔබට සෞභාග්‍යය ගෙන එනු ඇත — May this light bring you prosperity
            </motion.p>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════ */
export default function App() {
    const [lampStates,   setLampStates]   = useState({});
    const [selectedGuest, setSelectedGuest] = useState(null);
    const [dbReady,      setDbReady]      = useState(false);

    /* ── Firestore realtime listener ── */
    useEffect(() => {
        const unsub = onSnapshot(collection(db, "lamps"), (snap) => {
            const states = {};
            snap.forEach((d) => { states[d.id] = d.data().lit === true; });
            setLampStates(states);
            setDbReady(true);
        });
        return () => unsub();
    }, []);

    /* ── Write lit state to Firestore ── */
    const handleLight = useCallback(async () => {
        if (!selectedGuest) return;
        const id = selectedGuest.id;
        setLampStates((prev) => ({ ...prev, [id]: true })); // optimistic
        try {
            await setDoc(doc(db, "lamps", id), { lit: true });
        } catch (e) {
            console.error("Firestore write failed:", e);
        }
    }, [selectedGuest]);

    /* ── Global styles + flame keyframes ── */
    useEffect(() => {
        const style = document.createElement("style");
        style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap');
      @keyframes flBodyAnim {
        0%   { transform: scaleX(1)    scaleY(1)    skewX(0deg);  opacity:.88; }
        30%  { transform: scaleX(.88)  scaleY(1.08) skewX(4deg);  opacity:.92; }
        65%  { transform: scaleX(1.08) scaleY(.94)  skewX(-3deg); opacity:.85; }
        100% { transform: scaleX(.92)  scaleY(1.05) skewX(-4deg); opacity:.9;  }
      }
      @keyframes flMidAnim {
        0%   { transform: scaleX(1)   scaleY(1)   skewX(1deg);  opacity:.95; }
        50%  { transform: scaleX(.86) scaleY(1.1) skewX(-4deg); opacity:.88; }
        100% { transform: scaleX(1.1) scaleY(.92) skewX(3deg);  opacity:.97; }
      }
      @keyframes flCoreAnim {
        0%   { transform: scaleX(1)    scaleY(1);    opacity:1;   }
        50%  { transform: scaleX(.82)  scaleY(1.12); opacity:.9;  }
        100% { transform: scaleX(1.12) scaleY(.9);   opacity:1;   }
      }
      @keyframes flGlowAnim {
        0%   { transform: scale(1);    opacity:.6;  }
        100% { transform: scale(1.15); opacity:.35; }
      }
      * { box-sizing: border-box; margin:0; padding:0; }
      body { background:#0a0500; overflow-x:hidden; }
      ::-webkit-scrollbar { width:4px; background:#0a0500; }
      ::-webkit-scrollbar-thumb { background:#5a3010; border-radius:2px; }
    `;
        document.head.appendChild(style);
        return () => document.head.removeChild(style);
    }, []);

    /* ── Loading screen ── */
    if (!dbReady) {
        return (
            <div className="fixed inset-0 flex items-center justify-center"
                 style={{ background: "#0a0500" }}>
                <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    style={{ fontFamily: "'Cinzel',serif", fontSize: "0.65rem",
                        letterSpacing: "0.35em", color: "rgba(200,146,42,0.6)" }}
                >
                    PREPARING THE CEREMONY…
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ background: "#0a0500", minHeight: "100vh", color: "#fef8e8" }}>
            <div className="fixed inset-0 z-0" style={{
                background: "radial-gradient(ellipse at 50% 30%, #2a1500 0%, #120900 45%, #040100 100%)",
            }} />
            <Particles />
            <AnimatePresence mode="wait">
                {selectedGuest ? (
                    <LampView
                        key="lamp"
                        guest={selectedGuest}
                        isLit={!!lampStates[selectedGuest.id]}
                        onLight={handleLight}
                        onBack={() => setSelectedGuest(null)}
                    />
                ) : (
                    <Home
                        key="home"
                        lampStates={lampStates}
                        onSelect={setSelectedGuest}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}