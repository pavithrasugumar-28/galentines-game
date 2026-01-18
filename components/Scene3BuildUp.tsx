import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Scene3Props {
  onNext: () => void;
}

export const Scene3BuildUp: React.FC<Scene3Props> = ({ onNext }) => {
  useEffect(() => {
    // Automatically transition after the animation sequence
    const timer = setTimeout(onNext, 4500); 
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <motion.div 
      className="absolute inset-0 bg-black flex flex-col items-center justify-center p-8 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }} // Slow fade out
    >
      <motion.div
        className="max-w-md w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.p 
          className="text-white text-3xl md:text-5xl font-bold leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          I've been meaning to ask you something...
        </motion.p>
        
        <motion.div 
          className="mt-12 flex justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
            <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ duration: 1.5, repeat: Infinity }} 
                className="w-4 h-4 rounded-full bg-candy-pink"
            />
            <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ duration: 1.5, delay: 0.2, repeat: Infinity }} 
                className="w-4 h-4 rounded-full bg-candy-pink"
            />
            <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ duration: 1.5, delay: 0.4, repeat: Infinity }} 
                className="w-4 h-4 rounded-full bg-candy-pink"
            />
        </motion.div>
      </motion.div>

      {/* Pulse Effect Background */}
      <motion.div 
        className="absolute inset-0 rounded-full border-[100px] border-candy-pink opacity-10"
        initial={{ scale: 0 }}
        animate={{ scale: 2, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};