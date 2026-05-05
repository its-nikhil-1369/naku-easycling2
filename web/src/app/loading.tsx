"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';

export default function Loading() {
    return (
        <div className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center">
            {/* Logo Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center space-x-3 mb-8"
            >
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Droplet className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    NAKU Cleaning
                </span>
            </motion.div>

            {/* Infinite Progress Bar for Page Transitions */}
            <div className="w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden relative">
                <motion.div
                    className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
                    initial={{ left: "-100%", width: "100%" }}
                    animate={{ left: "100%" }}
                    transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <p className="mt-4 text-gray-400 text-xs font-medium tracking-[0.2em] uppercase">
                Loading...
            </p>
        </div>
    );
}
