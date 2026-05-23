
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

function ElegantShape({
    className,
    delay = 0,
    width = 400,
    height = 100,
    rotate = 0,
    gradient = "from-primary/[0.08]",
}: {
    className?: string;
    delay?: number;
    width?: number;
    height?: number;
    rotate?: number;
    gradient?: string;
}) {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        setIsMobile(window.innerWidth < 768);
    }, []);

    const finalWidth = isMobile ? Math.min(width * 0.5, 250) : width;
    const finalHeight = isMobile ? Math.min(height * 0.5, 70) : height;

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -150,
                rotate: rotate - 15,
            }}
            animate={{
                opacity: 1,
                y: 0,
                rotate: rotate,
            }}
            transition={{
                duration: 2,
                delay,
                ease: [0.23, 0.86, 0.39, 0.96],
            }}
            className={cn("absolute will-change-transform transform-gpu", className)}
        >
            <motion.div
                animate={{
                    y: [0, 15, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                style={{
                    width: finalWidth,
                    height: finalHeight,
                }}
                className="relative will-change-transform transform-gpu"
            >
                <div
                    className={cn(
                        "absolute inset-0 rounded-full",
                        "bg-gradient-to-r to-transparent",
                        gradient,
                        "md:backdrop-blur-[1px] backdrop-blur-none border-2 border-primary/[0.1]",
                        "md:shadow-[0_8px_32px_0_rgba(255,59,59,0.05)] shadow-none"
                    )}
                />
            </motion.div>
        </motion.div>
    );
}

export function GeometricBackground() {
    const [mounted, setMounted] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX - window.innerWidth / 2) * 0.015;
            const y = (e.clientY - window.innerHeight / 2) * 0.015;
            setMousePos({ x, y });
        };
        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 -z-20 overflow-hidden bg-[#0E0E12]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.03] blur-3xl opacity-50" />
            
            {mounted && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                    {/* Massive Parallax Saturn Planet */}
                    <motion.div 
                        animate={{
                            x: mousePos.x,
                            y: mousePos.y,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 30,
                            damping: 20,
                            mass: 0.8
                        }}
                        className="absolute -top-[5%] -right-[20%] md:-top-[15%] md:-right-[5%] w-[120vw] md:w-[60vw] aspect-square max-w-[1000px] min-w-[400px] opacity-[0.16] mix-blend-screen pointer-events-none select-none will-change-transform transform-gpu"
                    >
                        <img 
                            src="/saturn.png" 
                            alt="Massive Saturn Planet" 
                            className="w-full h-full object-contain filter drop-shadow-[0_0_80px_rgba(255,59,59,0.08)]"
                        />
                    </motion.div>
                    <ElegantShape
                        delay={0.3}
                        width={600}
                        height={140}
                        rotate={12}
                        gradient="from-primary/[0.1]"
                        className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
                    />

                    <ElegantShape
                        delay={0.5}
                        width={500}
                        height={120}
                        rotate={-15}
                        gradient="from-primary/[0.08]"
                        className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]"
                    />

                    <ElegantShape
                        delay={0.4}
                        width={300}
                        height={80}
                        rotate={-8}
                        gradient="from-primary/[0.05]"
                        className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]"
                    />
                </div>
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-[#0E0E12]/80 pointer-events-none" />
        </div>
    );
}
