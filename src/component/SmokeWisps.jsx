import { motion } from "framer-motion";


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

export default SmokeWisps;