import { motion } from "framer-motion";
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

export default SparkBurst;