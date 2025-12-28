"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";

// Particle class for symbiote effect
class Particle {
    constructor(x, y, canvas) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 3 + 2;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.life = 1;
        this.decay = Math.random() * 0.008 + 0.004;
        this.canvas = canvas;
        this.wiggle = Math.random() * Math.PI * 2;
    }

    update() {
        this.wiggle += 0.05;
        this.x += this.speedX + Math.sin(this.wiggle) * 0.5;
        this.y += this.speedY + Math.cos(this.wiggle) * 0.5;
        this.life -= this.decay;

        // Boundary check
        if (this.x < 0 || this.x > this.canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > this.canvas.height) this.speedY *= -1;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life * 0.6;
        ctx.fillStyle = "#1a1a2e";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#4a0e4e";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Character animation component
const AnimatedText = ({ text, className, delay = 0 }) => {
    const characters = text.split("");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 200,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
        },
    };

    return (
        <motion.span
            className={className}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {characters.map((char, index) => (
                <motion.span key={index} variants={child} style={{ display: "inline-block" }}>
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </motion.span>
    );
};

// Floating blog element component
const FloatingElement = ({ delay, duration, children, className }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{
                opacity: [0.05, 0.15, 0.05],
                y: [-50, 50, -50],
                x: [0, 30, 0],
            }}
            transition={{
                duration: duration || 20,
                delay: delay || 0,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default function HomeClient() {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const frameCountRef = useRef(0);

    // Venom symbiote cursor effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const handleMouseMove = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };

            // Reduce particle generation (only every 3rd frame)
            frameCountRef.current++;
            if (frameCountRef.current % 3 === 0) {
                particlesRef.current.push(
                    new Particle(
                        e.clientX + (Math.random() - 0.5) * 15,
                        e.clientY + (Math.random() - 0.5) * 15,
                        canvas
                    )
                );
            }

            // Limit particle count
            if (particlesRef.current.length > 80) {
                particlesRef.current = particlesRef.current.slice(-80);
            }
        };

        const drawTendrils = () => {
            const particles = particlesRef.current;
            const maxDistance = 120;

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity =
                            (1 - distance / maxDistance) *
                            Math.min(particles[i].life, particles[j].life) *
                            0.5;

                        // Draw organic Bezier curve tendril
                        const midX = (particles[i].x + particles[j].x) / 2;
                        const midY = (particles[i].y + particles[j].y) / 2;
                        const offsetX = (Math.random() - 0.5) * 30;
                        const offsetY = (Math.random() - 0.5) * 30;

                        ctx.save();
                        ctx.globalAlpha = opacity;
                        ctx.strokeStyle = "#000000";
                        ctx.lineWidth = 2 + Math.random() * 2;
                        ctx.shadowBlur = 10;
                        ctx.shadowColor = "#4a0e4e";

                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.quadraticCurveTo(
                            midX + offsetX,
                            midY + offsetY,
                            particles[j].x,
                            particles[j].y
                        );
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            }
        };

        const animate = () => {
            // CRITICAL FIX: Use clearRect instead of alpha overlay
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw particles
            particlesRef.current = particlesRef.current.filter((particle) => {
                particle.update();
                particle.draw(ctx);
                return particle.life > 0;
            });

            // Draw organic tendrils
            drawTendrils();

            requestAnimationFrame(animate);
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            {/* Canvas for symbiote effect */}
            <canvas
                ref={canvasRef}
                className="fixed inset-0 pointer-events-none z-0"
                style={{ background: "linear-gradient(to bottom, #0a0a0a, #000000)" }}
            />

            {/* Floating blog vibe elements */}
            <FloatingElement delay={0} duration={25} className="absolute top-20 left-10 opacity-5 z-0">
                <div className="w-64 h-40 border border-purple-900/30 rounded-lg p-4">
                    <div className="h-3 bg-purple-900/20 rounded mb-2 w-3/4" />
                    <div className="h-2 bg-purple-900/10 rounded mb-1" />
                    <div className="h-2 bg-purple-900/10 rounded w-5/6" />
                </div>
            </FloatingElement>

            <FloatingElement delay={5} duration={30} className="absolute top-40 right-20 opacity-5 z-0">
                <div className="w-48 h-48 border border-purple-900/30 rounded-full flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-purple-900/30" />
                </div>
            </FloatingElement>

            <FloatingElement delay={10} duration={35} className="absolute bottom-40 left-1/4 opacity-5 z-0">
                <div className="w-56 h-32 border border-purple-900/30 rounded-lg p-3">
                    <div className="flex gap-2 mb-2">
                        <div className="w-8 h-8 bg-purple-900/20 rounded" />
                        <div className="flex-1">
                            <div className="h-2 bg-purple-900/10 rounded mb-1 w-2/3" />
                            <div className="h-2 bg-purple-900/10 rounded w-1/2" />
                        </div>
                    </div>
                </div>
            </FloatingElement>

            {/* Main Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div className="max-w-6xl mx-auto text-center">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                            className="inline-flex items-center gap-2 bg-purple-900/20 border border-purple-700/30 rounded-full px-6 py-2 mb-8"
                        >
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            <span className="text-purple-300 text-sm font-medium">Welcome to Uzbek Blog</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-100 mb-6 leading-tight">
                            <AnimatedText text="Publish Your Thoughts." delay={0.3} />
                            <br />
                            <AnimatedText
                                text="Globally."
                                className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
                                delay={0.8}
                            />
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3, duration: 0.8 }}
                            className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12"
                        >
                            Share your ideas, stories, and expertise with the world. Join our community of writers and readers.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5, duration: 0.6 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4"
                        >
                            <Link href="/dashboard">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/60 transition-all flex items-center gap-2"
                                >
                                    Get Started
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </Link>

                            <Link href="/blog">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2"
                                >
                                    <BookOpen className="w-5 h-5" />
                                    Explore Posts
                                </motion.button>
                            </Link>
                        </motion.div>
                    </motion.div>

                    {/* Featured Posts Teaser */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.8, duration: 0.8 }}
                        className="mt-32"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8">Featured Content</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { icon: BookOpen, title: "Latest Articles", desc: "Discover fresh perspectives" },
                                { icon: TrendingUp, title: "Trending Topics", desc: "What's popular right now" },
                                { icon: Sparkles, title: "Top Writers", desc: "Follow the best creators" },
                            ].map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 2.0 + index * 0.1 }}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-purple-500/30 transition-all cursor-pointer group"
                                >
                                    <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <item.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-gray-400">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
