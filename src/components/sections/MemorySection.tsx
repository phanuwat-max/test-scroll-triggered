"use client";

import { motion } from "framer-motion";

const MEMORIES = [
    // Placeholder colors/gradients for now since we don't have real photos
    "bg-black/5", "bg-black/10", "bg-black/15", "bg-black/5",
    "bg-black/20", "bg-black/10", "bg-black/5", "bg-black/15"
];

export default function MemorySection() {
    return (
        <section id="memory" className="py-24 md:py-32 bg-[#D4D0CA]">
            <div className="max-w-6xl mx-auto px-6">
                <div className="container mx-auto px-4 mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black/80 mb-4">
                        Event Memories
                    </h2>
                    <p className="text-black/50">
                        Capturing the moments that matter.
                    </p>
                </div>

                {/* Masonry-style Grid (Simulated with columns) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {MEMORIES.map((colorClass, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className={`relative overflow-hidden rounded-xl ${colorClass} aspect-[3/4] group cursor-pointer`}
                        >
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

                            <div className="absolute bottom-4 left-4 text-xs font-medium text-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Memory 0{i + 1}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
