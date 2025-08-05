import React, { useEffect, useRef } from 'react';
import { Application } from '@splinetool/runtime';
import { motion } from 'framer-motion';

const SignupBanner = () => {
  const splineRef = useRef();

  useEffect(() => {
    const app = new Application(splineRef.current);
    app.load('https://prod.spline.design/sMFVGMnZ4wGOAA0n/scene.splinecode')
      .then(() => {
        console.log('Spline scene loaded successfully');
      })
      .catch((error) => {
        console.error('Spline loading error:', error);
      });

    return () => {
      app.dispose();
    };
  }, []);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-[80vw] mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-800 shadow-xl"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Text Content */}
        <div className="lg:w-1/2 p-12 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get started with our AI platform
          </h2>
          <p className="text-blue-100 text-lg mb-8">
            Sed egestas cras proin bibendum lorem. Ac nulla neque lacus risus tincidunt ultrices.
          </p>
          <a 
            href="/pricing" 
            className="inline-block bg-white text-blue-600 font-semibold px-6 py-3 rounded-md hover:bg-blue-50 transition-colors w-fit"
          >
            Get Started
          </a>
        </div>

        {/* Spline Container */}
        <div className="lg:w-1/2 h-64 md:h-80 lg:h-full">
          <canvas 
            ref={splineRef}
            className="w-full h-full"
            style={{ display: 'block' }}
          />
        </div>
      </div>
    </motion.section>
  );
};

export default SignupBanner;