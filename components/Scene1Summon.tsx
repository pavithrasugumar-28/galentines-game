import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Heart } from 'lucide-react';

interface Scene1Props {
  onNext: () => void;
}

export const Scene1Summon: React.FC<Scene1Props> = ({ onNext }) => {
  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-candy-lilac cursor-pointer overflow-hidden"
      onClick={onNext}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
    >
      {/* Floating Doodles Background */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 text-candy-pink opacity-50"
      >
        <Heart size={64} fill="currentColor" className="stroke-black stroke-2" />
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -15, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 text-candy-mint opacity-50"
      >
        <Sparkles size={80} className="stroke-black stroke-2" />
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.6 }}
        className="text-center z-10 p-8"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] stroke-black mb-8">
          Psst…<br/>hey you!
          <span className="inline-block ml-4 animate-bounce">👀💗</span>
        </h1>
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <div className="bg-white border-2 border-black px-4 py-2 rounded-full sticker-shadow-sm font-bold text-xl rotate-[-2deg]">
            ( Click anywhere )
          </div>
          <ArrowDown size={48} className="text-black mt-4" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};