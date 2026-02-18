"use client";

import { motion } from "framer-motion";

export default function WelcomeSection() {
    return (
        <section id="welcome" className="relative py-24 md:py-32 overflow-hidden bg-[#D4D0CA]">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-black/80">

                </h2>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-black/85 leading-[1.1] mb-8"
                >
                    Welcome Message
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="w-24 h-[1px] bg-black/15 mx-auto mb-8"
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-base md:text-lg text-black/50 leading-relaxed max-w-2xl mx-auto"
                >
                    Prepare to immerse yourself in a journey of innovation, purity, and connection.
                    Every detail today has been curated to reflect our commitment to the future of wellness.
                </motion.p>
            </div>
        </section>
    );
}
