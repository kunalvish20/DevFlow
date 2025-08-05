import React from "react";
import { motion } from "framer-motion";

const Insights = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-white" id="insights">
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <div className="space-y-6">
          <div>
            <p className="text-green-600 text-sm uppercase font-medium tracking-wider">
              AI-Powered Insights
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Discover how our AI can provide valuable <span className="text-green-600">insights</span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Nunc magna velit neque amet turpis tortor. Laoreet fermentum massa aenean facilisi risus cursus aliquam amet sem. Arcu elementum.
          </p>

          {/* Feature Item */}
          <div className="flex gap-4 items-start">
            <img
              src="https://cdn.prod.website-files.com/645d213d8e343b6af1224028/6529389c5edfd42a7b5b2cc6_timer-flash.svg"
              alt="Real-Time Analytics"
              className="w-10 h-10"
            />
            <div>
              <h4 className="text-xl font-semibold">Real-Time Analytics</h4>
              <p className="text-gray-600">
                Viverra nibh at ultrices amet quis. Arcu elementum quis elit ipsum commodo consectetur.
              </p>
            </div>
          </div>
        </div>

        {/* Animated Image */}
        <motion.div
          initial={{ opacity: 0, y: -50, rotateY: -10 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 1 }}
          className="relative transform rotate-3 hover:rotate-0 transition-all duration-500"
        >
          <img
            src="https://cdn.prod.website-files.com/645d213d8e343b6af1224028/6529435cd8ad287afa81790d_Img%202.webp"
            alt="AI Insights Screenshot"
            className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;
