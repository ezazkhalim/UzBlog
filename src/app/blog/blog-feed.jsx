"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } },
};

export default function BlogFeed({ initialBlogs }) {
    const [query, setQuery] = useState("");

    const filteredBlogs = initialBlogs.filter((blog) =>
        blog.title.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="pb-20">
            {/* Hero Section with Search */}
            <div className="relative bg-white border-b border-gray-100 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-50" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
                            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Articles</span>
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
                            Discover stories, thinking, and expertise from writers on any topic.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="max-w-xl mx-auto relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300 opacity-50" />
                        <div className="relative bg-white/80 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-sm flex items-center p-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                            <Search className="w-5 h-5 text-gray-400 ml-3 mr-3" />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                className="w-full bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 text-lg py-2"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                {filteredBlogs.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No articles found</h3>
                        <p className="text-gray-500">Try adjusting your search query.</p>
                    </div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        <AnimatePresence>
                            {filteredBlogs.map((blog) => (
                                <motion.div
                                    key={blog.id}
                                    variants={itemVariants}
                                    layout
                                    className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    {/* Image Placeholder (or real image if you have one) */}
                                    <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-blue-600/5 group-hover:bg-blue-600/0 transition-colors duration-300" />
                                        {/* Optional: Add an actual image here if available in blog object */}
                                    </div>

                                    <div className="flex-1 p-6 flex flex-col">
                                        <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-3">
                                            <span className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {new Date(blog.created_at).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </span>
                                            {/* Assuming you might have user info later, placeholder for now */}
                                            {/* <span className="flex items-center gap-1">
                                <User className="w-3.5 h-3.5" />
                                Author
                            </span> */}
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                                            {blog.title}
                                        </h3>

                                        <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                                            {blog.content}
                                        </p>

                                        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                                            <Link
                                                href={`/blog/${blog.id}`}
                                                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                                            >
                                                Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
