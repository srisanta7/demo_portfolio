import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../utils/animations';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center lg:text-left"
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-300">Available for freelance work</span>
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-white">
            Crafting Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Masterpieces
            </span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            I help startups and agencies build high-performance websites with focus on animation, interactivity, and conversion.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a 
              href="#work"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-full transition-all flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              View Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-full transition-all flex items-center gap-2 w-full sm:w-auto justify-center backdrop-blur-sm"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Tech Stack Logos (Simulated with text for simplicity/reliability) */}
             <span className="font-display font-bold text-xl">REACT</span>
             <span className="font-display font-bold text-xl">TAILWIND</span>
             <span className="font-display font-bold text-xl">NODE.JS</span>
             <span className="font-display font-bold text-xl">FIGMA</span>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-md mx-auto">
             {/* Abstract Code Visualization */}
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl rotate-6 opacity-30 blur-2xl animate-pulse" />
             <div className="relative z-10 bg-slate-900 border border-white/10 rounded-2xl p-6 shadow-2xl h-full flex flex-col gap-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="flex-1 space-y-3 font-mono text-sm text-slate-400 overflow-hidden">
                  <p><span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = <span className="text-yellow-300">{`{`}</span></p>
                  <p className="pl-4">name: <span className="text-green-400">'Alex Sterling'</span>,</p>
                  <p className="pl-4">skills: [<span className="text-green-400">'React'</span>, <span className="text-green-400">'TypeScript'</span>, <span className="text-green-400">'UI/UX'</span>],</p>
                  <p className="pl-4">hardWorker: <span className="text-red-400">true</span>,</p>
                  <p className="pl-4">coffeeLevel: <span className="text-blue-400">Infinity</span></p>
                  <p><span className="text-yellow-300">{`}`}</span>;</p>
                  <div className="h-px bg-white/10 my-4" />
                  <p className="text-slate-500">// Ready to build your next project</p>
                  <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg mt-auto">
                    <p className="text-blue-400 text-xs">Term: npm start</p>
                    <p className="text-green-400 text-xs mt-1">Starting development server...</p>
                    <p className="text-white text-xs mt-1">Compiled successfully!</p>
                  </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;