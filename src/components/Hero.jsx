"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);

  // We track the scroll progress of the container
  // It gives us 0 at the very start, and 1 when the container's bottom hits viewport bottom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Adding a spring for smoother scroll transformations (avoiding jitter)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Dynamic scroll-based transforms for the main vehicle
  // X position moves across screen, with a slight ease towards the end
  const objectX = useTransform(smoothProgress, [0, 0.4, 0.8, 1], ["-30vw", "40vw", "90vw", "130vw"]);
  // Y position adds a slight arc or bump over the trajectory
  const objectY = useTransform(smoothProgress, [0, 0.5, 1], ["0%", "-10%", "5%"]);
  // Rotate adjusts to match the trajectory angle slightly
  const objectRotate = useTransform(smoothProgress, [0, 0.5, 1], [0, -2, 5]);
  const objectScale = useTransform(smoothProgress, [0, 0.5, 1], [0.9, 1.1, 0.95]);

  // For the background or secondary elements (parallax effect)
  const bgY = useTransform(smoothProgress, [0, 1], ["0%", "20%"]);
  const headerOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const headerY = useTransform(smoothProgress, [0, 0.3], ["0%", "-30%"]);
  const headerScale = useTransform(smoothProgress, [0, 0.3], [1, 0.95]);

  return (
    <div ref={containerRef} className="relative h-[250vh] w-full bg-[#050505] text-white selection:bg-cyan-500/30">
      
      {/* Sticky container for the hero content so it stays in view while scrolling the 250vh */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Deep, premium background gradient with parallax */}
        <motion.div 
          style={{ y: bgY }}
          className="absolute inset-[-50%] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-800 via-[#0a0a0a] to-[#020202] opacity-70 z-0"
        >
          {/* Subtle grid pattern overlay for a tech aesthetic */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiIC8+CjxwYXRoIGQ9Ik0wIDAuNWg0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiAvPgo8cGF0aCBkPSJNMCA4LjVoNDAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgLz4KPHBhdGggZD0iTTcuNSAwdi00ME0xNy41IDB2LTQwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiIC8+Cjwvc3ZnPg==')] opacity-20 pointer-events-none" />
        </motion.div>

        {/* Content Wrapper */}
        <motion.div 
          style={{ opacity: headerOpacity, y: headerY, scale: headerScale }}
          className="relative z-10 flex flex-col items-center w-full px-4 text-center mt-[-10vh]"
        >
          
          {/* Subheading - Fade In */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
            className="flex items-center gap-4 mb-6"
          >
             <div className="h-[1px] w-8 md:w-16 bg-gradient-to-r from-transparent to-cyan-500" />
             <p className="text-cyan-400 font-mono text-xs md:text-sm tracking-[0.5em] uppercase">
               Next-Gen Mobility
             </p>
             <div className="h-[1px] w-8 md:w-16 bg-gradient-to-l from-transparent to-cyan-500" />
          </motion.div>

          {/* Headline - Initial staggered reveal */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[6rem] tracking-[0.2em] font-light mb-14 text-white drop-shadow-2xl"
          >
            W E L C O M E <br className="md:hidden" />
            <span className="font-medium tracking-[0.15em] bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-blue-500">
               I T Z F I Z Z
            </span>
          </motion.h1>

          {/* Stats Container - Staggered reveal */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.2, delayChildren: 0.6 } }
            }}
            className="flex flex-wrap justify-center gap-12 md:gap-24"
          >
            {[
              { value: "0.5s", label: "0-60 MPH" },
              { value: "400", label: "MILES RANGE" },
              { value: "AWD", label: "DUAL MOTOR" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
                }}
                className="flex flex-col items-center group cursor-default"
              >
                <span className="text-4xl md:text-5xl font-semibold text-white mb-3 group-hover:text-cyan-300 transition-colors duration-500">{stat.value}</span>
                <span className="text-[10px] md:text-xs text-neutral-400 uppercase tracking-[0.3em]">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

        </motion.div>

        {/* Improved Scroll-animated Vehicle */}
        <motion.div 
          style={{ 
            x: objectX, 
            y: objectY, 
            rotate: objectRotate, 
            scale: objectScale 
          }}
          className="absolute bottom-[20%] z-20 w-fit drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]"
        >
          {/* Detailed Concept Vehicle Container */}
          <div className="relative w-[300px] h-[80px] md:w-[500px] md:h-[120px]">
            
            {/* Main Body Chassis */}
            <div className="absolute bottom-2 left-6 right-6 top-10 bg-gradient-to-r from-neutral-800 to-neutral-700 rounded-b-3xl rounded-t-lg shadow-inner z-10" />

            {/* Aerodynamic Canopy / Top section */}
            <div className="absolute top-2 left-1/4 right-1/3 h-12 bg-gradient-to-br from-black/80 to-neutral-800/80 rounded-t-[50%] skew-x-[-15deg] backdrop-blur-md border-t border-white/20 z-10 overflow-hidden">
               {/* Internal glowing dashboard reflection */}
               <motion.div 
                 animate={{ opacity: [0.4, 0.8, 0.4] }}
                 transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute bottom-0 left-4 w-12 h-4 rounded-full bg-cyan-500/30 blur-md"
               />
            </div>

            {/* Side Panel & Trim */}
            <div className="absolute bottom-4 left-4 right-2 h-10 bg-gradient-to-r from-neutral-900 via-neutral-800 to-black rounded-full border border-white/10 z-20 flex items-center shadow-2xl overflow-hidden pointer-events-none">
              
              {/* Sleek character line across the side */}
              <div className="absolute top-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              
              {/* Animated Engine Core / Thruster at the back */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1 w-6 h-6 rounded-full bg-cyan-400 blur-[6px]" 
              />
              <div className="absolute left-3 w-3 h-3 rounded-full bg-white shadow-[0_0_15px_rgba(34,211,238,1)]" />

              {/* Dynamic Speed Lines Trailing */}
              <div className="absolute -left-12 w-24 h-[1px] bg-gradient-to-r from-transparent to-cyan-500/50" />
              <div className="absolute -left-8 top-3 w-16 h-[0.5px] bg-gradient-to-r from-transparent to-blue-400/40" />
              <div className="absolute -left-16 bottom-2 w-32 h-[1px] bg-gradient-to-r from-transparent to-white/20" />
            </div>

            {/* Front Headlight Assembly */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20">
               <div className="w-4 h-6 bg-white/90 rounded-l-full shadow-[0_0_20px_rgba(255,255,255,1)]" />
               {/* Headlight Beam */}
               <motion.div 
                 animate={{ opacity: [0.6, 0.9, 0.6] }}
                 transition={{ duration: 0.1, repeat: Infinity }}
                 className="absolute top-1/2 -translate-y-1/2 left-2 w-64 h-1 bg-gradient-to-r from-white to-transparent blur-[2px] opacity-80 mix-blend-screen" 
               />
               <div className="absolute top-1/2 -translate-y-1/2 left-2 w-48 h-8 bg-gradient-to-r from-cyan-400/20 to-transparent blur-xl pointer-events-none" />
            </div>

            {/* Wheels */}
            {/* Back Wheel */}
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-0 left-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black border-[4px] border-neutral-800 z-30 shadow-[inset_0_0_10px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden"
            >
              {/* Rim Spokess */}
              <div className="absolute inset-2 rounded-full border border-neutral-600/50" />
              <div className="w-full h-1 bg-gradient-to-r from-neutral-700 via-neutral-400 to-neutral-700" />
              <div className="absolute w-1 h-full bg-gradient-to-b from-neutral-700 via-neutral-400 to-neutral-700" />
              <div className="absolute w-2 h-2 rounded-full bg-cyan-500/50 blur-[2px]" />
            </motion.div>

            {/* Front Wheel */}
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
               className="absolute bottom-0 right-14 w-12 h-12 md:w-16 md:h-16 rounded-full bg-black border-[4px] border-neutral-800 z-30 shadow-[inset_0_0_10px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-2 rounded-full border border-neutral-600/50" />
              <div className="w-full h-1 bg-gradient-to-r from-neutral-700 via-neutral-400 to-neutral-700" />
              <div className="absolute w-1 h-full bg-gradient-to-b from-neutral-700 via-neutral-400 to-neutral-700" />
              <div className="absolute w-2 h-2 rounded-full bg-cyan-500/50 blur-[2px]" />
            </motion.div>

          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center justify-center text-neutral-500 z-10"
        >
          <span className="text-[9px] tracking-[0.4em] uppercase mb-4 text-cyan-400/60 font-semibold drop-shadow-md">Scroll Down</span>
          <div className="w-[1px] h-12 md:h-20 bg-neutral-800 relative overflow-hidden">
             <motion.div 
               animate={{ y: ["-100%", "100%"] }}
               transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
               className="absolute inset-0 w-full h-1/2 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
             />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
