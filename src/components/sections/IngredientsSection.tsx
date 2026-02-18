"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const INGREDIENTS = [
    {
        name: "Ashwagandha KSM-66",
        desc: "Clinically proven to reduce stress and cortisol levels.",
        color: "#D4D0CA",
    },
    {
        name: "L-Theanine",
        desc: "Promotes relaxation without drowsiness.",
        color: "#E5E1DB",
    },
    {
        name: "Rhodiola Rosea",
        desc: "Adaptogen for physical and mental endurance.",
        color: "#D4D0CA",
    },
    {
        name: "Magnesium Bisglycinate",
        desc: "Superior absorption for muscle recovery and sleep.",
        color: "#E5E1DB",
    },
];

export default function IngredientsSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Prepare duplicate sets for infinite loop: [Previous] [Current] [Next]
    // Original (4 items) -> Doubled (8 items) -> Tripled (24 items total to ensure smooth loop)
    const BASE_ITEMS = [...INGREDIENTS, ...INGREDIENTS]; // 8 items
    const LOOP_ITEMS = [...BASE_ITEMS, ...BASE_ITEMS, ...BASE_ITEMS]; // 24 items

    // Handle Infinite Loop Logic
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const handleScroll = () => {
            const totalWidth = container.scrollWidth;
            const oneSetWidth = totalWidth / 3; // Width of one set of 8 items

            // If scrolled past the second set (into the third), jump back to second
            // Using a threshold slightly less than strictly 2x to avoid glitching at exact boundary
            if (container.scrollLeft >= oneSetWidth * 2 - 10) {
                container.scrollLeft -= oneSetWidth;
            }
            // If scrolled into the first set (past zero), jump forward to second
            else if (container.scrollLeft <= 10) {
                container.scrollLeft += oneSetWidth;
            }
        };

        container.addEventListener("scroll", handleScroll);

        // Initial positioning: Start at the beginning of the MIDDLE set
        // We use a small timeout to ensure layout is ready
        const timeout = setTimeout(() => {
            const totalWidth = container.scrollWidth;
            const oneSetWidth = totalWidth / 3;
            container.scrollLeft = oneSetWidth;
        }, 100);

        return () => {
            container.removeEventListener("scroll", handleScroll);
            clearTimeout(timeout);
        };
    }, []);

    // Wheel event handler for horizontal scrolling
    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const handleWheel = (evt: WheelEvent) => {
            // If horizontal scroll is possible
            if (container.scrollWidth > container.clientWidth) {
                if (Math.abs(evt.deltaY) > Math.abs(evt.deltaX)) {
                    // Prevent default vertical scroll
                    evt.preventDefault();
                    // Scroll horizontally instead
                    container.scrollLeft += evt.deltaY;
                }
            }
        };

        // passive: false is required to use preventDefault
        container.addEventListener("wheel", handleWheel, { passive: false });

        return () => {
            container.removeEventListener("wheel", handleWheel);
        };
    }, []);

    return (
        <section id="ingredients" className="py-24 md:py-32 bg-[#D4D0CA]">
            <div className="max-w-6xl mx-auto px-6 mb-16">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-black/80">
                    Our Pure Ingredients
                    <br />
                    <span className="text-black/40">Potent Results.</span>
                </h2>
            </div>

            {/* Horizontal Scroll Area */}
            <div
                ref={scrollContainerRef}
                className="w-full overflow-x-auto pb-12 px-6 scrollbar-hide cursor-grab active:cursor-grabbing"
            >
                <div className="flex gap-6 w-max">
                    {LOOP_ITEMS.map((item, i) => (
                        <div
                            key={i}
                            className="w-[300px] md:w-[400px] aspect-[4/5] md:aspect-square flex flex-col justify-between p-8 border border-black/10 rounded-2xl bg-[#D4D0CA] hover:bg-black/[0.02] transition-colors duration-500 shrink-0"
                        >
                            <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center text-xs font-medium text-black/50">
                                {String((i % 8) + 1).padStart(2, '0')}
                            </div>
                            <div>
                                <h3 className="text-xl md:text-2xl font-medium text-black/80 mb-2">
                                    {item.name}
                                </h3>
                                <p className="text-black/50 text-sm md:text-base leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
