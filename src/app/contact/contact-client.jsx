"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Mail, Phone, MapPin, Send, Rocket } from "lucide-react";
import confetti from "canvas-confetti";

// Star particle class for canvas animation
class Star {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = `hsl(${200 + Math.random() * 60}, 100%, 70%)`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsl(${200 + Math.random() * 60}, 100%, 70%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Floating label input component
const FloatingInput = ({ label, type = "text", name, required = true, multiline = false }) => {
    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    return (
        <div className="relative">
            {multiline ? (
                <textarea
                    name={name}
                    required={required}
                    rows={4}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => {
                        setFocused(false);
                        setHasValue(e.target.value !== "");
                    }}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 pt-6 pb-2 text-white placeholder-transparent focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all resize-none"
                    placeholder={label}
                />
            ) : (
                <input
                    type={type}
                    name={name}
                    required={required}
                    onFocus={() => setFocused(true)}
                    onBlur={(e) => {
                        setFocused(false);
                        setHasValue(e.target.value !== "");
                    }}
                    className="w-full bg-white/5 border border-white/20 rounded-xl px-4 pt-6 pb-2 text-white placeholder-transparent focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20 transition-all"
                    placeholder={label}
                />
            )}
            <label
                className={`absolute left-4 transition-all pointer-events-none ${focused || hasValue
                        ? "top-2 text-xs text-indigo-400"
                        : "top-1/2 -translate-y-1/2 text-base text-gray-400"
                    }`}
            >
                {label}
            </label>
        </div>
    );
};

// Magnetic button component
const MagneticButton = ({ children, onClick }) => {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        x.set(distanceX * 0.3);
        y.set(distanceY * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            type="submit"
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/60 transition-shadow flex items-center justify-center gap-2"
        >
            {children}
        </motion.button>
    );
};

export default function ContactClient() {
    const canvasRef = useRef(null);
    const starsRef = useRef([]);
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Canvas star trail effect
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
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Create multiple stars per frame for denser trail
            for (let i = 0; i < 3; i++) {
                starsRef.current.push(new Star(x + Math.random() * 10 - 5, y + Math.random() * 10 - 5));
            }
        };

        const animate = () => {
            ctx.fillStyle = "rgba(2, 6, 23, 0.1)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            starsRef.current = starsRef.current.filter((star) => {
                star.update();
                star.draw(ctx);
                return star.life > 0;
            });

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate submission
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Trigger confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#6366f1", "#8b5cf6", "#ec4899"],
        });

        setSubmitted(true);
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            {/* Canvas for star trail */}
            <canvas
                ref={canvasRef}
                className="fixed inset-0 pointer-events-none z-0"
                style={{ background: "linear-gradient(to bottom, #020617, #0f172a)" }}
            />

            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl w-full"
                >
                    {!submitted ? (
                        <div className="grid md:grid-cols-5 gap-8">
                            {/* Contact Info */}
                            <div className="md:col-span-2 space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
                                        Let's Connect
                                    </h1>
                                    <p className="text-gray-400 text-lg">
                                        Have a question or want to work together? Send us a message through space.
                                    </p>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-4"
                                >
                                    {[
                                        { icon: Mail, text: "hello@uzbekblog.com" },
                                        { icon: Phone, text: "+998 90 123 45 67" },
                                        { icon: MapPin, text: "Tashkent, Uzbekistan" },
                                    ].map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3 text-gray-300 hover:text-indigo-400 transition-colors group"
                                        >
                                            <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-indigo-400/50 transition-colors">
                                                <item.icon className="w-5 h-5" />
                                            </div>
                                            <span>{item.text}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            </div>

                            {/* Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="md:col-span-3"
                            >
                                <form
                                    onSubmit={handleSubmit}
                                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-6"
                                >
                                    <FloatingInput label="Your Name" name="name" />
                                    <FloatingInput label="Email Address" type="email" name="email" />
                                    <FloatingInput label="Your Message" name="message" multiline />

                                    <MagneticButton>
                                        {isSubmitting ? (
                                            <>
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                                >
                                                    <Rocket className="w-5 h-5" />
                                                </motion.div>
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                Send Message
                                            </>
                                        )}
                                    </MagneticButton>
                                </form>
                            </motion.div>
                        </div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", duration: 0.6 }}
                                className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
                            >
                                <Rocket className="w-12 h-12 text-white" />
                            </motion.div>
                            <h2 className="text-4xl font-bold text-white mb-4">Message Sent! 🚀</h2>
                            <p className="text-gray-400 text-lg mb-8">
                                Your message has been launched into space. We'll get back to you soon!
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-colors"
                            >
                                Send Another
                            </button>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
