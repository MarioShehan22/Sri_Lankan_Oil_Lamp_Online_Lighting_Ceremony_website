import { useEffect, useRef, useState } from "react";
import DiyaSVG from "./DiyaSVG.jsx";
import SparkBurst from "./SparkBurst.jsx";
import { motion, AnimatePresence } from "framer-motion";
import SmokeWisps from "./SmokeWisps.jsx";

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
        { w: 180, h: 100, color: "rgba(255,160,0,0.33)", dur: 2.0 },
        { w: 380, h: 200, color: "rgba(255,100,0,0.14)", dur: 2.6 },
        { w: 620, h: 330, color: "rgba(255,60,0,0.06)",  dur: 3.4 },
    ];

    return (
        <motion.div
            key="lamp-view"
            className="fixed inset-0 z-50 overflow-hidden"
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "env(safe-area-inset-top, 1rem) env(safe-area-inset-right, 1rem) env(safe-area-inset-bottom, 1rem) env(safe-area-inset-left, 1rem)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* ── Animated background ── */}
            <motion.div
                className="absolute inset-0"
                animate={{
                    background: isLit
                        ? "radial-gradient(ellipse at 50% 58%, #6a2e00 0%, #2a1000 28%, #0a0400 65%)"
                        : "radial-gradient(ellipse at 50% 60%, #180a00 0%, #080300 55%, #000 100%)",
                }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />

            {/* ── Mandala watermark ── */}
            <svg
                className="absolute pointer-events-none"
                style={{
                    top: "50%", left: "50%",
                    transform: "translate(-50%,-52%)",
                    opacity: 0.04,
                    width: "min(580px, 90vw)",
                    height: "auto",
                }}
                viewBox="0 0 300 300"
            >
                <g fill="none" stroke="rgba(200,146,42,1)" strokeWidth="0.5">
                    {[148, 120, 90, 60, 30].map((r) => (
                        <circle key={r} cx="150" cy="150" r={r} />
                    ))}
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

            {/* ── Glow halos ── */}
            {halos.map((h, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: h.w, height: h.h,
                        top: "50%", left: "50%",
                        transform: "translate(-50%, -38%)",
                        background: `radial-gradient(ellipse, ${h.color} 0%, transparent 70%)`,
                    }}
                    animate={isLit
                        ? { scale: [1, 1.1, 1], opacity: [0.9, 0.6, 0.9] }
                        : { opacity: 0 }}
                    transition={{
                        duration: h.dur,
                        delay: i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* ── Back button (top-left, safe on all devices) ── */}
            <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                onClick={onBack}
                style={{
                    position: "fixed",
                    top: "max(1.2rem, env(safe-area-inset-top, 1.2rem))",
                    left: "max(1.2rem, env(safe-area-inset-left, 1.2rem))",
                    zIndex: 100,
                    fontFamily: "'Cinzel',serif",
                    fontSize: "clamp(0.5rem, 1.5vw, 0.6rem)",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "rgba(200,146,42,0.65)",
                    border: "1px solid rgba(200,146,42,0.25)",
                    background: "rgba(10,4,0,0.85)",
                    padding: "0.55rem 1rem",
                    cursor: "pointer",
                    backdropFilter: "blur(4px)",
                    WebkitBackdropFilter: "blur(4px)",
                }}
                whileHover={{ borderColor: "#c8922a", color: "#c8922a" }}
                whileTap={{ scale: 0.95 }}
            >
                ← Back
            </motion.button>

            {/* ── Main content column ── */}
            <div style={{
                position: "relative",
                zIndex: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "100%",
                maxWidth: 640,
                padding: "0 1rem",
                gap: 0,
            }}>

                {/* Guest welcome */}
                <motion.div
                    style={{ textAlign: "center", marginBottom: "clamp(1rem, 3vw, 2rem)" }}
                    initial={{ opacity: 0, y: -22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span style={{
                        display: "block",
                        fontFamily: "'Cormorant Garamond',serif",
                        fontStyle: "italic",
                        fontSize: "clamp(0.75rem, 2vw, 0.9rem)",
                        letterSpacing: "0.24em",
                        color: "rgba(200,146,42,0.65)",
                        marginBottom: "0.4rem",
                    }}>
                        Warmly welcoming
                    </span>

                    <motion.div
                        style={{
                            fontFamily: "'Cinzel',serif",
                            fontSize: "clamp(1.1rem, 4vw, 2.1rem)",
                            letterSpacing: "0.08em",
                            color: "#f0c060",
                            lineHeight: 1.3,
                            wordBreak: "break-word",
                        }}
                        animate={{
                            textShadow: isLit
                                ? [
                                    "0 0 50px rgba(255,200,80,0.6), 0 0 100px rgba(255,120,0,0.3)",
                                    "0 0 70px rgba(255,200,80,0.8), 0 0 120px rgba(255,120,0,0.4)",
                                    "0 0 50px rgba(255,200,80,0.6), 0 0 100px rgba(255,120,0,0.3)",
                                ]
                                : "0 0 30px rgba(255,200,80,0.25)",
                        }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                        {guest.name}
                    </motion.div>

                    <div style={{
                        fontFamily: "'Cormorant Garamond',serif",
                        fontStyle: "italic",
                        fontSize: "clamp(0.75rem, 2vw, 0.85rem)",
                        color: "rgba(254,248,232,0.35)",
                        letterSpacing: "0.08em",
                        marginTop: "0.3rem",
                    }}>
                        {guest.title}
                    </div>
                </motion.div>

                {/* ── The Lamp ── */}
                <motion.div
                    style={{
                        position: "relative",
                        cursor: isLit ? "default" : "pointer",
                        filter: isLit
                            ? "drop-shadow(0 0 30px rgba(255,150,0,0.4))"
                            : "none",
                        transition: "filter 1.5s ease",
                        userSelect: "none",
                        touchAction: "manipulation",
                    }}
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
                    whileHover={!isLit ? { scale: 1.04, filter: "brightness(1.12)" } : {}}
                    whileTap={!isLit ? { scale: 0.97 } : {}}
                    onClick={!isLit ? onLight : undefined}
                >
                    {/* Responsive lamp size */}
                    <div style={{
                        position: "relative",
                        width: "min(400px, 78vw, 55vh)",
                    }}>
                        <DiyaSVG lit={isLit} size="100%" />
                        <SparkBurst key={sparkKey} active={showSparks} />
                        <SmokeWisps active={isLit} />
                    </div>
                </motion.div>

                {/* ── Tap hint / Blessing ── */}
                <motion.div
                    style={{
                        marginTop: "clamp(1rem, 3vw, 1.75rem)",
                        textAlign: "center",
                        minHeight: "2rem",
                    }}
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
                                style={{
                                    fontFamily: "'Cinzel',serif",
                                    fontSize: "clamp(0.55rem, 1.8vw, 0.65rem)",
                                    letterSpacing: "0.35em",
                                    color: "rgba(200,146,42,0.5)",
                                    textTransform: "uppercase",
                                }}
                            >
                                පහන දැල්වීමට පහන් තිරය Click කරන්න
                            </motion.p>
                        ) : (
                            <motion.p
                                key="blessed"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6, ease: "easeOut" }}
                                style={{
                                    fontFamily: "'Cinzel',serif",
                                    fontSize: "clamp(0.5rem, 1.6vw, 0.6rem)",
                                    letterSpacing: "0.12em",
                                    color: "rgba(200,146,42,0.65)",
                                    padding: "0 1rem",
                                }}
                            >
                                ✦ ශ්‍රී ලාංකිය ආලෝකය — May This Sacred Light Bless You ✦
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* ── Screen flash on ignition ── */}
            <AnimatePresence>
                {showSparks && (
                    <motion.div
                        style={{
                            position: "fixed",
                            inset: 0,
                            background: "rgba(255,210,80,0.28)",
                            pointerEvents: "none",
                            zIndex: 200,
                        }}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default LampView;