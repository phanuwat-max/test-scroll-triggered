"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface TextScrambleProps {
    children: string;
    className?: string;
    trigger?: boolean; // If true, triggers immediately on mount instead of scroll
}

export default function TextScramble({ children, className = "", trigger = false }: TextScrambleProps) {
    const elRef = useRef<HTMLSpanElement>(null);

    // Characters to use for scrambling (mix of uppercase, lowercase, numbers, symbols)
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;':,./<>?";

    useEffect(() => {
        const el = elRef.current;
        if (!el) return;

        const originalText = children;
        const duration = 1.5; // Animation duration in seconds

        // Scramble function
        const animateText = () => {
            let startTime = Date.now();

            const update = () => {
                const currentTime = Date.now();
                const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

                // Calculate creating the scrambled text
                // As progress increases, more characters become the correct ones from originalText
                let result = "";

                for (let i = 0; i < originalText.length; i++) {
                    if (originalText[i] === " ") {
                        result += " ";
                        continue;
                    }

                    if (progress >= 1 || Math.random() < progress) {
                        // Show correct character
                        result += originalText[i];
                    } else {
                        // Show random character
                        result += chars[Math.floor(Math.random() * chars.length)];
                    }
                }

                el.innerText = result;

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            };

            update();
        };

        if (trigger) {
            animateText();
        } else {
            // Trigger on scroll
            ScrollTrigger.create({
                trigger: el,
                start: "top 85%", // Start when top of element hits 85% of viewport height
                onEnter: () => animateText(),
                once: true, // Only run once
            });
        }

        // Cleanup not strictly necessary for simple ref animation logic, 
        // but ScrollTrigger instances are automatically cleaned up if we killed the context.
        // For simplicity with useEffect, this is fine.

    }, [children, trigger]);

    // Render initial state (can be empty, opacity 0, or just the text)
    // For SEO, we put the text in, but immediate JS might replace it.
    // We'll trust the hydration.
    return (
        <span ref={elRef} className={`${className} inline-block`}>
            {children}
        </span>
    );
}
