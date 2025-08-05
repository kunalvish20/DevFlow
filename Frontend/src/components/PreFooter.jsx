import React from "react";
import { motion } from "framer-motion";

const bubbles = [
  { size: 50, x: -200, y: 50 },
  { size: 30, x: 80, y: 180 },
  { size: 60, x: -100, y: 300 },
  { size: 40, x: 120, y: 100 },
  { size: 35, x: -150, y: 250 },
];

const PreFooter = () => {
  return (
    <section className="relative h-screen w-full bg-gradient-to-br from-blue-600 to-blue-800 overflow-hidden flex items-center justify-between px-10 py-20 text-white">
      {/* Bubble animations */}
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.4, y: 0 }}
          animate={{ opacity: 0.7, y: -120 }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", delay: i * 0.5 }}
          className="absolute rounded-full bg-white/20 backdrop-blur-md shadow-md border border-white/30"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `calc(50% + ${bubble.x}px)`,
            top: `calc(50% + ${bubble.y}px)`,
          }}
        />
      ))}

      {/* Left content */}
      <div className="z-10 text-left max-w-xl">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
          Experience smarter HR management now
        </h2>
        <button className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition">
          Get started
        </button>
      </div>

      {/* Right-side glass cards */}
      <div className="z-10 grid grid-cols-1 gap-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-56 h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg flex items-center justify-center text-white"
          >
            <p className="text-lg font-semibold">Glass Card {i + 1}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PreFooter;
