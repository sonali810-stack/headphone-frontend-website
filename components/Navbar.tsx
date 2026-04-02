'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(true);

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 50) {
            setHidden(false);
        } else {
            setHidden(true);
        }
    });

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-300"
            initial={{ opacity: 0, y: -20 }}
            animate={{
                opacity: hidden ? 0 : 1,
                y: hidden ? -20 : 0,
                backgroundColor: "rgba(5, 5, 5, 0.75)",
                backdropFilter: "blur(12px)"
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
        >
            {/* Logo */}
            <div className="flex items-center gap-2">
                <span className="text-xl font-medium tracking-tight text-white/90">Sony</span>
                <span className="text-sm font-light text-white/50 border-l border-white/20 pl-2 ml-1 tracking-wider">WH-1000XM6</span>
            </div>

            {/* Center Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                {['Overview', 'Technology', 'Noise Cancelling', 'Specs'].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(' ', '-')}`}
                        className="hover:text-white transition-colors duration-200"
                    >
                        {item}
                    </a>
                ))}
            </div>

            {/* CTA */}
            <div className="flex items-center">
                <button className="relative group px-5 py-2 rounded-full overflow-hidden bg-white/5 hover:bg-white/10 transition-all border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-sony-blue/20 to-sony-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10 text-sm font-medium text-white group-hover:text-white transition-colors">
                        Pre-order
                    </span>
                </button>
            </div>
        </motion.nav>
    );
}
