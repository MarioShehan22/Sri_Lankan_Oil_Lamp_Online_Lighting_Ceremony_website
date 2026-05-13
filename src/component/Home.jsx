import GuestCard from "./GuestCard.jsx";
import { GUESTS } from "../App.jsx";
import { motion, AnimatePresence } from "framer-motion";

function Home({ lampStates, onSelect }) {
    const litCount = Object.values(lampStates).filter(Boolean).length;

    return (
        <motion.div
            key="home"
            className="relative z-10 min-h-screen flex flex-col items-center"
            style={{ padding: "0 1.5rem 4rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Gold top bar */}
            <div className="w-full" style={{
                height: 4,
                background: "linear-gradient(90deg,transparent,#c8922a,#ffd700,#c8922a,transparent)",
                marginBottom: "3rem",
            }} />

            {/* Header */}
            <motion.div
                className="text-center w-full"
                style={{ maxWidth: 700, marginBottom: "0.5rem" }}
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <span className="block" style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontStyle: "italic",
                    fontSize: "0.95rem",
                    letterSpacing: "0.28em",
                    color: "rgba(200,146,42,0.75)",
                    marginBottom: "1rem",
                    display: "block",
                }}>
                    ✦ ශ්‍රී ලාංකිය ආලෝක උළෙල ✦
                </span>

                <h1 style={{
                    fontFamily: "'Cinzel',serif",
                    fontWeight: 400,
                    fontSize: "clamp(1.8rem,4.5vw,3rem)",
                    letterSpacing: "0.13em",
                    color: "#f0c060",
                    textShadow: "0 0 60px rgba(255,200,80,0.18)",
                    lineHeight: 1.3,
                    marginBottom: "0.75rem",
                }}>
                    Oil Lamp Lighting<br />Ceremony
                </h1>

                <p style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontStyle: "italic",
                    fontSize: "1.05rem",
                    color: "rgba(254,248,232,0.38)",
                    letterSpacing: "0.08em",
                }}>
                    An ancient tradition of light &amp; blessing
                </p>
            </motion.div>

            {/* Divider */}
            <motion.div
                className="flex items-center gap-3"
                style={{ width: "100%", maxWidth: 580, margin: "2rem 0" }}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
            >
                <div className="flex-1 h-px" style={{
                    background: "linear-gradient(90deg,transparent,#c8922a,transparent)"
                }} />
                <div style={{
                    width: 8, height: 8,
                    background: "#c8922a",
                    transform: "rotate(45deg)",
                    boxShadow: "0 0 8px #c8922a",
                }} />
                <div className="flex-1 h-px" style={{
                    background: "linear-gradient(90deg,transparent,#c8922a,transparent)"
                }} />
            </motion.div>

            {/* Lit counter */}
            <AnimatePresence>
                {litCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            border: "1px solid rgba(200,146,42,0.35)",
                            background: "rgba(80,38,4,0.3)",
                            fontFamily: "'Cinzel',serif",
                            fontSize: "0.62rem",
                            letterSpacing: "0.25em",
                            color: "rgba(200,146,42,0.7)",
                            padding: "0.5rem 1.5rem",
                            marginBottom: "1.25rem",
                        }}
                    >
                        {litCount} / {GUESTS.length} lamps lit ✦
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Select label */}
            <p style={{
                fontFamily: "'Cinzel',serif",
                fontSize: "0.63rem",
                letterSpacing: "0.38em",
                color: "rgba(200,146,42,0.48)",
                textTransform: "uppercase",
                marginBottom: "2rem",
            }}>
                Select your name to light the lamp
            </p>

            {/* Guest Grid */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                gap: "1.25rem",
                width: "100%",
                maxWidth: 960,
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

            {/* Footer quote */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{
                    fontFamily: "'Cormorant Garamond',serif",
                    fontStyle: "italic",
                    fontSize: "0.82rem",
                    color: "rgba(254,248,232,0.2)",
                    letterSpacing: "0.08em",
                    marginTop: "3.5rem",
                    textAlign: "center",
                }}
            >
                ආලෝකය ඔබට සෞභාග්‍යය ගෙන එනු ඇත — May this light bring you prosperity
            </motion.p>
        </motion.div>
    );
}

export default Home;