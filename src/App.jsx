import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "./config/firebaseConfig.js";
import {
    collection,
    doc,
    setDoc,
    onSnapshot,
} from "firebase/firestore";
import Particles from "./component/Particles.jsx";
import LampView from "./component/LampView.jsx";
import Home from "./component/Home.jsx";

// ── Guest list ──────────────────────────────────────────
export const GUESTS = [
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