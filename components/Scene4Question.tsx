import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Button } from './Button';

interface Scene4Props {
  onNext: () => void;
  userName: string;
}

export const Scene4Question: React.FC<Scene4Props> = ({ onNext, userName }) => {
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [noHoverCount, setNoHoverCount] = useState(0);

  const handleYes = () => {
    // EXPLOSION
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // Transition after short delay
    setTimeout(onNext, 1500);
  };

  const moveNoButton = () => {
    const range = 200 + (noHoverCount * 50); 
    const x = (Math.random() - 0.5) * range;
    const y = (Math.random() - 0.5) * range;
    setNoBtnPosition({ x, y });
    setNoHoverCount(prev => prev + 1);
  };

  return (
    <motion.div 
      className="absolute inset-0 bg-candy-yellow flex flex-col items-center justify-center p-6 text-center overflow-hidden"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", bounce: 0.5 }}
    >
       {/* Background Burst */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[200vw] bg-white opacity-20 rotate-12 animate-spin-slow" style={{ backgroundImage: 'conic-gradient(from 0deg, transparent 0 20deg, white 20deg 40deg)' }}></div>
      </div>

      <motion.div
        className="z-10 relative"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-5xl md:text-7xl font-black text-candy-pink drop-shadow-[6px_6px_0_rgba(0,0,0,1)] stroke-black mb-12 leading-tight">
          {userName}, WILL YOU BE MY GALENTINE?
          <span className="block text-4xl mt-4 text-black drop-shadow-none">💖 👯‍♀️ 💖</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-center min-h-[200px]">
          <Button 
            onClick={handleYes}
            className="text-2xl md:text-3xl px-12 py-6 animate-bounce-wild z-20"
          >
            HECK YES! 💕
          </Button>

          <div className="relative">
             <motion.div
               animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
               transition={{ type: "spring", stiffness: 300, damping: 20 }}
               onMouseEnter={moveNoButton}
               onTouchStart={moveNoButton} // For mobile sanity
               className="inline-block"
             >
                <Button 
                  variant="danger"
                  className="text-xl md:text-2xl px-8 py-4 opacity-90"
                  onClick={(e) => { e.preventDefault(); moveNoButton(); }}
                >
                  {noHoverCount === 0 ? "I need a sec 😳" : 
                   noHoverCount < 3 ? "Wait wait..." : 
                   noHoverCount < 5 ? "Too slow!" : "Okay choose Yes! 😠"}
                </Button>
             </motion.div>
             
             {noHoverCount > 0 && (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="absolute -bottom-12 left-0 right-0 text-sm font-bold bg-white border-2 border-black p-1 rounded-md sticker-shadow-sm -rotate-2"
               >
                 Take your time... but choose wisely 👀
               </motion.div>
             )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};