import {motion} from "framer-motion";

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

export default Particles;