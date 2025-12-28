"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Target, Users, Rocket } from "lucide-react";

// Letter-by-letter animation for hero text
const AnimatedText = ({ text }) => {
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
        },
    };

    return (
        <motion.div
            style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
            variants={container}
            initial="hidden"
            animate="visible"
        >
            {words.map((word, index) => (
                <motion.span
                    variants={child}
                    key={index}
                    style={{ marginRight: "0.25rem" }}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
};

// Timeline milestone component
const TimelineMilestone = ({ year, title, description, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`flex gap-8 items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
        >
            <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all">
                    <span className="text-indigo-400 font-bold text-sm">{year}</span>
                    <h3 className="text-2xl font-bold text-white mt-2 mb-3">{title}</h3>
                    <p className="text-gray-300">{description}</p>
                </div>
            </div>
            <div className="relative">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 z-10 relative"
                />
            </div>
            <div className="flex-1" />
        </motion.div>
    );
};

// Team member card with 3D tilt
const TeamCard = ({ name, role, image }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-indigo-500/20 hover:border-indigo-500/60 transition-all"
            style={{ transformStyle: "preserve-3d" }}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 mb-4 flex items-center justify-center">
                    <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{name}</h3>
                <p className="text-indigo-400 text-sm">{role}</p>
            </div>
        </motion.div>
    );
};

export default function AboutClient() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const milestones = [
        {
            year: "2020",
            title: "The Beginning",
            description: "Started with a vision to revolutionize digital experiences.",
        },
        {
            year: "2021",
            title: "First Major Launch",
            description: "Released our flagship product to 10,000+ users worldwide.",
        },
        {
            year: "2022",
            title: "Global Expansion",
            description: "Opened offices in 5 countries and grew team to 50+ members.",
        },
        {
            year: "2023",
            title: "Innovation Award",
            description: "Recognized as the most innovative startup of the year.",
        },
    ];

    const team = [
        { name: "Alex Johnson", role: "CEO & Founder" },
        { name: "Sarah Chen", role: "CTO" },
        { name: "Michael Brown", role: "Head of Design" },
        { name: "Emily Davis", role: "Lead Developer" },
    ];

    return (
        <div ref={containerRef} className="min-h-screen bg-slate-900">
            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-purple-900/20" />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-center relative z-10"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.6, type: "spring" }}
                        className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 rounded-full px-6 py-2 mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <span className="text-indigo-300 text-sm font-medium">About Our Journey</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
                        <AnimatedText text="We Build The Future" />
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto"
                    >
                        Crafting exceptional digital experiences that inspire and transform.
                    </motion.p>
                </motion.div>
            </section>

            {/* Mission Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Target, title: "Our Mission", text: "To empower businesses with cutting-edge technology." },
                        { icon: Sparkles, title: "Our Vision", text: "A world where innovation knows no boundaries." },
                        { icon: Rocket, title: "Our Values", text: "Excellence, integrity, and customer-first mindset." },
                    ].map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all"
                        >
                            <item.icon className="w-12 h-12 text-indigo-400 mb-4" />
                            <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                            <p className="text-gray-300">{item.text}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-20 px-4 relative">
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
                    >
                        Our Story
                    </motion.h2>

                    {/* Vertical Timeline Line */}
                    <div className="absolute left-1/2 top-40 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 to-transparent" />

                    <div className="space-y-16">
                        {milestones.map((milestone, index) => (
                            <TimelineMilestone key={milestone.year} {...milestone} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-white text-center mb-16"
                    >
                        Meet Our Team
                    </motion.h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <TeamCard {...member} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
