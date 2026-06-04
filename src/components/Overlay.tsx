"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Opacity transforms for each section - perfectly sequential to avoid overlapping
  const opacity1 = useTransform(scrollYProgress, [0, 0.10, 0.15, 0.87, 0.93], [1, 1, 0, 0, 1]);
  const y1 = useTransform(scrollYProgress, [0, 0.15, 0.86, 0.87, 0.93], [0, -100, -100, 0, 0]);

  const opacity2 = useTransform(scrollYProgress, [0.25, 0.32, 0.52, 0.58], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.32, 0.52, 0.58], [100, 0, 0, -100]);

  const opacity3 = useTransform(scrollYProgress, [0.60, 0.67, 0.87, 0.93], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.60, 0.67, 0.87, 0.93], [100, 0, 0, -100]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 w-full h-[350vh] pointer-events-none z-10">
      <div className="sticky top-0 h-screen w-full flex items-center">
        
        {/* Section 1 (0% scroll): Center */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }} 
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white drop-shadow-2xl">
            Sarath Krishnan
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-400 font-medium tracking-wide">
            Full Stack MERN Developer
          </p>
          <p className="mt-4 text-gray-400 text-sm sm:text-base max-w-lg mx-auto font-light leading-relaxed">
            Motivated MCA graduate with hands-on experience in scalable web application development.
          </p>
        </motion.div>

        {/* Section 2 (30% scroll): Left Aligned */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }} 
          className="absolute inset-y-0 left-0 flex flex-col justify-center pl-6 sm:pl-12 md:pl-32 max-w-2xl px-6"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-4 sm:mb-6 text-white drop-shadow-lg leading-none">
            Scalable Web Apps.
          </h2>
          <p className="text-sm sm:text-base md:text-xl text-gray-400 font-light leading-relaxed">
            Specializing in modern frontend architectures and robust backends using React.js, Next.js, Node.js, and MongoDB.
          </p>
        </motion.div>

        {/* Section 3 (60% scroll): Right Aligned */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }} 
          className="absolute inset-y-0 right-0 flex flex-col justify-center pr-6 sm:pr-12 md:pr-32 text-right max-w-2xl px-6"
        >
          <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-4 sm:mb-6 text-white drop-shadow-lg leading-none">
            End-to-end Solutions.
          </h2>
          <p className="text-sm sm:text-base md:text-xl text-gray-400 font-light leading-relaxed">
            From highly secure e-Sign gateways to AI-driven detection systems, bridging the gap between design and complex engineering.
          </p>
        </motion.div>

      </div>
    </div>
  );
}
