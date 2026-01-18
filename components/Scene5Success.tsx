import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Camera, Gift, Star } from 'lucide-react';
import { Button } from './Button';

interface Scene5Props {
  onReplay: () => void;
  onOpenStickers: () => void;
}

export const Scene5Success: React.FC<Scene5Props> = ({ onReplay, onOpenStickers }) => {
  return (
    <motion.div 
      className="absolute inset-0 bg-candy-pink flex flex-col items-center justify-center p-6 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Raining stickers bg */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
         {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-white"
              initial={{ y: -50, x: Math.random() * window.innerWidth }}
              animate={{ y: window.innerHeight + 100, rotate: 360 }}
              transition={{ 
                duration: Math.random() * 5 + 5, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 5 
              }}
            >
              <Star size={Math.random() * 30 + 20} />
            </motion.div>
         ))}
      </div>

      <motion.div 
        className="bg-white border-4 border-black p-8 md:p-12 rounded-3xl sticker-shadow max-w-2xl w-full text-center z-10"
        initial={{ scale: 0.5, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <img 
            src={`https://picsum.photos/seed/galentine/200/200`} 
            alt="Celebration" 
            className="w-48 h-48 rounded-full border-4 border-black sticker-shadow-sm object-cover mx-auto"
          />
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-black mb-4 text-candy-lilac stroke-black drop-shadow-[3px_3px_0_rgba(0,0,0,1)]">
          YAYYYYY!!! 💖
        </h1>
        
        <p className="text-xl md:text-2xl font-bold mb-8 leading-relaxed">
          You’re officially my Galentine!!!<br/>
          <span className="text-candy-pink">This just became my favorite timeline ✨</span>
        </p>

        <div className="flex flex-col gap-4">
           <Button onClick={onOpenStickers} variant="primary" className="bg-candy-yellow text-black w-full flex items-center justify-center gap-2 text-xl">
             <Gift size={24} /> 🎁 UNLOCK STICKER PACK
           </Button>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Button onClick={() => alert("Screenshot this screen and send it to me! 📸")} variant="secondary" className="flex items-center justify-center gap-2">
               <Camera size={20} /> Screenshot
             </Button>
             <Button onClick={onReplay} variant="danger" className="flex items-center justify-center gap-2">
               <RefreshCw size={20} /> Replay
             </Button>
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};