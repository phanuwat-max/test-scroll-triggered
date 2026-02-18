"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ===========================
   Hero / Welcome Section
   ===========================
   Centered layout with a scroll-driven
   mask-reveal on the main heading,
   inspired by the reference design.
   =========================== */

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
};

export default function HeroSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    /* Scroll-driven mask reveal: as user scrolls,
       the mask opens from center outward */
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    /* Map scroll → mask size (small → large) */
    const maskSize = useTransform(scrollYProgress, [0, 0.4], ["100%", "250%"]);
    /* Fade out content on scroll */
    const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

    return (
        <section
            ref={sectionRef}
            id="welcome"
            className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
        >
            {/* ---- Background ---- */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,58,237,0.12),transparent_70%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_30%_70%,rgba(59,130,246,0.08),transparent_60%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_30%_30%_at_70%_30%,rgba(6,182,212,0.05),transparent_50%)]" />

                {/* Subtle grid */}
                <div
                    className="absolute inset-0 opacity-[0.018]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(124,58,237,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.4) 1px, transparent 1px)",
                        backgroundSize: "100px 100px",
                    }}
                />
            </div>

            {/* ---- Content ---- */}
            <motion.div
                style={{ opacity: contentOpacity, y: contentY }}
                className="relative z-10 container-main"
            >
                <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center text-center"
                >
                    {/* Eyebrow */}
                    <motion.div variants={fadeUp} className="mb-6 sm:mb-8">
                        <span className="inline-flex items-center gap-2.5 text-[0.65rem] sm:text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground/70">
                            <span className="w-6 h-px bg-brand-purple/40" />
                            ปีการศึกษา 2569
                            <span className="w-6 h-px bg-brand-purple/40" />
                        </span>
                    </motion.div>

                    {/* Main heading — scroll-mask reveal */}
                    <motion.div
                        variants={fadeUp}
                        className="relative mb-6 sm:mb-8"
                    >
                        <motion.h1
                            style={{
                                maskImage: `radial-gradient(ellipse at 50% 50%, black 0%, black 60%, transparent 80%)`,
                                WebkitMaskImage: `radial-gradient(ellipse at 50% 50%, black 0%, black 60%, transparent 80%)`,
                                maskSize: maskSize as unknown as string,
                                WebkitMaskSize: maskSize as unknown as string,
                                maskPosition: "center",
                                WebkitMaskPosition: "center",
                                maskRepeat: "no-repeat",
                                WebkitMaskRepeat: "no-repeat",
                            }}
                            className="font-extrabold tracking-tight leading-[1.08] max-w-4xl mx-auto"
                        >
                            <span className="block text-foreground">ปฐมนิเทศ</span>
                            <span className="block text-gradient">นักศึกษาใหม่</span>
                        </motion.h1>
                    </motion.div>

                    {/* Subtitle */}
                    <motion.p
                        variants={fadeUp}
                        className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto mb-10 sm:mb-12 text-balance"
                    >
                        ก้าวแรกสู่เส้นทางการเรียนรู้ — พบกับกิจกรรม
                        คำแนะนำ และเพื่อนใหม่ที่จะร่วมเดินทางไปด้วยกัน
                    </motion.p>

                    {/* CTA */}
                    <motion.div
                        variants={fadeUp}
                        className="flex flex-col gap-3 sm:flex-row sm:items-center"
                    >
                        <a
                            href="#agenda"
                            className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-brand-purple text-sm font-semibold text-white tracking-wide transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_32px_-4px_rgba(124,58,237,0.5)] active:scale-[0.97]"
                        >
                            ดูกำหนดการ
                        </a>
                        <a
                            href="#memory"
                            className="inline-flex items-center justify-center h-12 px-8 rounded-full text-sm font-semibold text-muted-foreground border border-white/[0.08] tracking-wide transition-all duration-300 hover:text-foreground hover:border-white/[0.15] hover:bg-white/[0.03] active:scale-[0.97]"
                        >
                            ภาพความทรงจำ
                        </a>
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* ---- Scroll indicator ---- */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[0.55rem] tracking-[0.25em] uppercase text-muted-foreground/40 font-medium">
                    scroll
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-px h-10 bg-gradient-to-b from-brand-purple/30 to-transparent"
                />
            </motion.div>
        </section>
    );
}
