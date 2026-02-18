"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { LOGOS } from "@/data/logos";

/* ===========================
   Navigation Links
   =========================== */
const NAV_LINKS = [
    { href: "#welcome", label: "Welcome" },
    { href: "#ingredients", label: "Ingredients" },
    { href: "#agenda", label: "Agenda" },
    { href: "#memory", label: "Memory" },
] as const;

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const lastScrollY = useRef(0);
    const isAutoScrolling = useRef(false);

    useEffect(() => {
        const onAutoScrollStart = () => {
            isAutoScrolling.current = true;
            setHidden(false);
        };
        const onAutoScrollEnd = () => {
            isAutoScrolling.current = false;
        };

        window.addEventListener("capsule-auto-scroll-start", onAutoScrollStart);
        window.addEventListener("capsule-auto-scroll-end", onAutoScrollEnd);

        return () => {
            window.removeEventListener("capsule-auto-scroll-start", onAutoScrollStart);
            window.removeEventListener("capsule-auto-scroll-end", onAutoScrollEnd);
        };
    }, []);

    useEffect(() => {
        const onScroll = () => {
            const currentScrollY = window.scrollY;

            // Set background style
            // Only show background after the capsule sequence (scrollytelling) ends
            setScrolled(currentScrollY > window.innerHeight * 5.5);

            // SCROLLYTELLING LOGIC:
            // The capsule sequence is approx 600vh (6 * viewportHeight).
            // - Inside this range: Auto-hide (hide on down, show on up) for immersion.
            // - Outside this range: Always Show (sticky) for navigation.

            if (isAutoScrolling.current) {
                setHidden(false);
                lastScrollY.current = currentScrollY;
                return;
            }

            const viewportHeight = window.innerHeight;
            const scrollyEnd = viewportHeight * 6;

            if (currentScrollY < scrollyEnd) {
                // Inside scrollytelling: Hide ALWAYS if scrolled down a bit (both up and down)
                // User request: "Hide both when scrolling up and down, specifically when viewing capsule"
                if (currentScrollY > 50) {
                    setHidden(true);
                } else {
                    setHidden(false); // Show at the very top
                }
            } else {
                // Outside: Always show
                setHidden(false);
            }

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{
                y: hidden ? -140 : 0,
                opacity: 1,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled
                ? "bg-[#D4D0CA]/80 backdrop-blur-xl shadow-sm shadow-black/5"
                : ""
                }`}
        >
            <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20 sm:h-24">
                {/* Logo */}
                <a href="#" className="relative group flex items-center gap-2">
                    <span className="text-base sm:text-lg font-bold tracking-tight text-black/85">
                        Capsule
                    </span>
                    <span className="hidden sm:inline-block text-[0.6rem] font-semibold tracking-widest uppercase text-black/35 border border-black/12 rounded-full px-2 py-0.5">
                        Wellness
                    </span>
                </a>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="relative px-4 py-2 text-[0.82rem] font-medium text-black/45 rounded-full transition-colors hover:text-black/80 hover:bg-black/[0.04]"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-lg hover:bg-black/[0.04] transition-colors cursor-pointer"
                    aria-label="Menu"
                >
                    <motion.span
                        animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                        className="block w-5 h-[1.5px] bg-black/60 rounded-full origin-center"
                    />
                    <motion.span
                        animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                        className="block w-5 h-[1.5px] bg-black/60 rounded-full"
                    />
                    <motion.span
                        animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                        className="block w-5 h-[1.5px] bg-black/60 rounded-full origin-center"
                    />
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden bg-[#D4D0CA]/90 backdrop-blur-xl border-t border-black/[0.06]"
                    >
                        <ul className="flex flex-col py-3 px-5">
                            {NAV_LINKS.map((link, i) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.06 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-3 px-3 text-[0.9rem] font-medium text-black/50 rounded-lg hover:text-black/80 hover:bg-black/[0.04] transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
            {/* Sub-navbar Logo Marquee */}

        </motion.header>
    );
}
