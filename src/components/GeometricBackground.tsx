
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-primary/[0.08]",
    isMobile = false,
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
    isMobile?: boolean;
}) {
    const finalWidth = isMobile ? Math.min(width * 0.45, 200) : width;
    const finalHeight = isMobile ? Math.min(height * 0.45, 60) : height;

    return (
        <motion.div
            initial={{ opacity: 0, y: -100, rotate: rotate - 10 }}
            animate={{ opacity: 1, y: 0, rotate }}
            transition={{ duration: isMobile ? 1 : 2, delay, ease: [0.23, 0.86, 0.39, 0.96] }}
            className={cn("absolute", className)}
        >
            {/* Only float on desktop */}
            <motion.div
                animate={isMobile ? {} : { y: [0, 12, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                style={{ width: finalWidth, height: finalHeight, willChange: isMobile ? 'auto' : 'transform' }}
                className="relative"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "border border-primary/[0.07]",
                        !isMobile && "shadow-[0_8px_32px_0_rgba(10,189,227,0.04)]"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

export function GeometricBackground() {
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();
    const isHomePage = pathname === '/';
    const [isMobile, setIsMobile] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const rafRef = useRef<number | null>(null);
    const pendingPos = useRef({ x: 0, y: 0 });

    // Throttled mousemove via rAF — one setState per animation frame max
    const handleMouseMove = useCallback((e: MouseEvent) => {
        pendingPos.current = {
            x: (e.clientX - window.innerWidth / 2) * 0.012,
            y: (e.clientY - window.innerHeight / 2) * 0.012,
        };
        if (!rafRef.current) {
            rafRef.current = requestAnimationFrame(() => {
                setMousePos({ ...pendingPos.current });
                rafRef.current = null;
            });
        }
    }, []);

    useEffect(() => {
        setMounted(true);
        const mobile = window.innerWidth < 768 || /Mobi|Android/i.test(navigator.userAgent);
        setIsMobile(mobile);

        // Only add parallax on desktop
        if (!mobile) {
            window.addEventListener("mousemove", handleMouseMove, { passive: true });
        }
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [handleMouseMove]);

    return (
        <div className="fixed inset-0 -z-20 overflow-hidden bg-[#0E0E12]" style={{ contain: 'layout style' }}>
            {/* Background image — shown on all pages except home */}
            {!isHomePage && (
                <div
                    className="absolute inset-0 z-0 pointer-events-none"
                    style={{
                        backgroundImage: 'url(/background.jpg)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        opacity: 0.08,
                        willChange: 'transform',
                        transform: 'translateZ(0)',
                    }}
                />
            )}
            {/* Dark overlay to keep text readable over the bg */}
            {!isHomePage && (
                <div className="absolute inset-0 z-0 pointer-events-none bg-[#0E0E12]/80" />
            )}
            {/* Subtle ambient gradient — pure CSS, zero cost */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.025] via-transparent to-primary/[0.015] opacity-50 pointer-events-none" />

            {mounted && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                    {/* Saturn planet — only parallax on desktop */}
                    <motion.div
                        animate={isMobile ? {} : { x: mousePos.x, y: mousePos.y }}
                        transition={isMobile ? {} : { type: "spring", stiffness: 25, damping: 22, mass: 0.9 }}
                        className="absolute -top-[5%] -right-[20%] md:-top-[15%] md:-right-[5%] w-[120vw] md:w-[60vw] aspect-square max-w-[1000px] min-w-[300px] opacity-[0.13] pointer-events-none select-none"
                    >
                        <img
                            src="/saturn.png"
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                        />
                    </motion.div>

                    {/* Decorative shapes — only 2 on mobile */}
                    <ElegantShape
                        delay={0.3}
                        width={600}
                        height={140}
                        rotate={12}
                        gradient="from-primary/[0.09]"
                        className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                        isMobile={isMobile}
                    />
                    <ElegantShape
                        delay={0.5}
                        width={500}
                        height={120}
                        rotate={-15}
                        gradient="from-primary/[0.07]"
                        className="right-[-5%] top-[70%] md:top-[75%]"
                        isMobile={isMobile}
                    />
                    {!isMobile && (
                        <ElegantShape
                            delay={0.4}
                            width={300}
                            height={80}
                            rotate={-8}
                            gradient="from-primary/[0.05]"
                            className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                        />
                    )}
                </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-[#0E0E12]/70 pointer-events-none" />
        </div>
    );
}
