import MiniDiya from "./MiniDiya.jsx";
import { motion, AnimatePresence } from "framer-motion";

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

export default GuestCard;