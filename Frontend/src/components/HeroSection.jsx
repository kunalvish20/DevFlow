import { motion } from 'framer-motion';
import { useRef } from 'react';
import SplineBackground from './SplineBackground';

const HeroSection = ({ onLaunch }) => {
  const aboutUsRef = useRef(null);

  const scrollToAboutUs = () => {
    if (aboutUsRef.current) {
      aboutUsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-white text-black px-4 overflow-hidden">
        <SplineBackground rotateX={0} rotateY={0} />

        {/* Overlay content */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-bold mb-6 z-10 text-center text-black"
        >
          Future of Navigation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg text-gray-700 max-w-xl text-center mb-8 z-10"
        >
          Cutting-edge UI components designed for the next generation web interfaces
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex space-x-4 mb-16 z-10"
        >
          <button
            onClick={onLaunch}
            className="px-6 py-3 rounded-full font-semibold bg-gray-900 text-white shadow-lg hover:bg-gray-700 transition"
          >
            Get Started
          </button>
          <button
            onClick={scrollToAboutUs}
            className="px-6 py-3 rounded-full font-semibold bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-100 transition"
          >
            Learn More
          </button>
        </motion.div>

        <button onClick={scrollToAboutUs} className="absolute bottom-10 animate-bounce z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </section>
      <div ref={aboutUsRef}>
        {/* AboutUs component would go here */}
      </div>
    </>
  );
};

export default HeroSection;
