"use client";

import { motion } from "framer-motion";

const AGENDA_ITEMS = [
    { time: "09:00", title: "Registration & Welcome Breakfast", desc: "Check-in and enjoy clear mind elixirs." },
    { time: "10:00", title: "Keynote: The Future of Biology", desc: "Dr. Elena Sandoz on bio-hacking trends." },
    { time: "11:30", title: "Panel: Design & Wellness", desc: "Integrating health into everyday artifacts." },
    { time: "13:00", title: "Networking Lunch", desc: "Plant-based curated menu." },
    { time: "14:30", title: "Workshop: Breath & Focus", desc: "Practical techniques for mental clarity." },
    { time: "16:00", title: "Closing Remarks", desc: "Future roadmap and gift bags." },
];

export default function AgendaSection() {
    return (
        <section id="agenda" className="py-24 md:py-32 bg-[#D4D0CA]">
            <div className="max-w-4xl mx-auto px-6">
                <h2 className="text-center text-xs font-medium tracking-[0.25em] uppercase text-black/40 mb-16">
                    Agenda — June 24, 2026
                </h2>

                <div className="relative border-l border-black/10 ml-3 md:ml-0 space-y-12 md:space-y-16">
                    {AGENDA_ITEMS.map((item, i) => (
                        <div key={i} className="relative pl-8 md:pl-12">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-black/20 ring-4 ring-[#D4D0CA] z-10" />

                                <div className="grid md:grid-cols-[100px_1fr] gap-2 md:gap-8 items-baseline">
                                    <span className="text-sm font-mono text-black/40 tabular-nums font-medium">
                                        {item.time}
                                    </span>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-medium text-black/85 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-black/50 text-sm md:text-base leading-relaxed max-w-xl">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
