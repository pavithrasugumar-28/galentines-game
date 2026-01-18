import React from 'react';
import { motion, Variants } from 'framer-motion';
import { ArrowLeft, Star, Heart, Zap, Crown, Sparkles, Gem } from 'lucide-react';
import { Button } from './Button';

interface Scene6Props {
  onBack: () => void;
}

export const Scene6Stickers: React.FC<Scene6Props> = ({ onBack }) => {
  const stickers = [
    { id: 1, icon: Star, color: 'text-candy-yellow', bg: 'bg-candy-lilac', label: 'Certified Star', rotate: -5 },
    { id: 2, icon: Heart, color: 'text-candy-pink', bg: 'bg-white', label: 'Heart Snatcher', rotate: 3 },
    { id: 3, icon: Crown, color: 'text-yellow-400', bg: 'bg-candy-blue', label: 'Bestie Royalty', rotate: -2 },
    { id: 4, icon: Zap, color: 'text-orange-400', bg: 'bg-candy-mint', label: 'Chaos Energy', rotate: 6 },
    { id: 5, icon: Sparkles, color: 'text-candy-lilac', bg: 'bg-candy-yellow', label: 'Vibe Check: 100', rotate: -4 },
    { id: 6, icon: Gem, color: 'text-blue-400', bg: 'bg-candy-pink', label: 'Forever Gem', rotate: 2 },
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: { type: "spring", bounce: 0.6 } }
  };

  return (
    <motion.div 
      className="absolute inset-0 bg-candy-mint flex flex-col items-center justify-center p-6 overflow-y-auto"
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: "spring", damping: 20 }}
    >
      <div className="max-w-4xl w-full relative z-10">
        <div className="flex items-center justify-between mb-8">
           <Button onClick={onBack} variant="danger" className="!px-4 !py-2 !text-base flex items-center gap-2">
             <ArrowLeft size={20} /> Back
           </Button>
           <h2 className="text-3xl md:text-5xl font-black text-white stroke-black drop-shadow-[4px_4px_0_rgba(0,0,0,1)] text-right">
             YOUR STICKERS
           </h2>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 pb-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {stickers.map((sticker) => (
            <motion.div
              key={sticker.id}
              variants={item}
              whileHover={{ scale: 1.1, rotate: 0, zIndex: 10 }}
              className={`relative group cursor-pointer`}
              style={{ rotate: `${sticker.rotate}deg` }}
            >
              <div className={`aspect-square rounded-3xl border-4 border-black sticker-shadow flex flex-col items-center justify-center ${sticker.bg} p-4 transition-shadow`}>
                 <sticker.icon size={64} className={`${sticker.color} stroke-black stroke-2 drop-shadow-md mb-2`} />
                 <span className="font-bold text-center text-black text-sm md:text-lg uppercase tracking-tight leading-tight">
                   {sticker.label}
                 </span>
                 
                 {/* Shiny effect overlay */}
                 <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="bg-white/80 backdrop-blur border-2 border-black p-4 rounded-xl text-center font-bold"
        >
          ✨ Pro tip: You can't actually download these, but you spiritually own them now. ✨
        </motion.div>
      </div>
      
       {/* Background decoration */}
       <div className="absolute inset-0 opacity-10 pointer-events-none" 
            style={{ 
              backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2px)', 
              backgroundSize: '30px 30px' 
            }} 
       />
    </motion.div>
  );
};