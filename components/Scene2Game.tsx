import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Cat } from 'lucide-react';

interface Scene2Props {
  onNext: () => void;
}

interface GameItem {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  type: 'heart' | 'cat';
}

export const Scene2Game: React.FC<Scene2Props> = ({ onNext }) => {
  const [items, setItems] = useState<GameItem[]>([]);
  const [score, setScore] = useState(0);
  const TARGET_SCORE = 5;

  // Initialize Items
  useEffect(() => {
    const newItems: GameItem[] = [];
    for (let i = 0; i < 5; i++) {
      newItems.push({
        id: i,
        x: Math.random() * (window.innerWidth - 100) + 50,
        y: Math.random() * (window.innerHeight - 100) + 50,
        dx: (Math.random() - 0.5) * 8, // Random horizontal speed
        dy: (Math.random() - 0.5) * 8, // Random vertical speed
        type: Math.random() > 0.3 ? 'heart' : 'cat'
      });
    }
    setItems(newItems);
  }, []);

  // Game Loop for Movement
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prevItems => prevItems.map(item => {
        let newX = item.x + item.dx;
        let newY = item.y + item.dy;
        let newDx = item.dx;
        let newDy = item.dy;

        // Bounce off walls
        if (newX <= 0 || newX >= window.innerWidth - 80) newDx = -newDx;
        if (newY <= 0 || newY >= window.innerHeight - 80) newDy = -newDy;

        return { ...item, x: newX, y: newY, dx: newDx, dy: newDy };
      }));
    }, 20);

    return () => clearInterval(interval);
  }, []);

  const handleCatch = (id: number) => {
    // Play sound effect (optional/simulated visually)
    const newScore = score + 1;
    setScore(newScore);
    
    // Remove item
    setItems(prev => prev.filter(i => i.id !== id));

    if (newScore >= TARGET_SCORE) {
      setTimeout(onNext, 800); // Delay slightly before transition
    }
  };

  return (
    <motion.div 
      className="absolute inset-0 bg-candy-blue overflow-hidden cursor-crosshair"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* HUD */}
      <div className="absolute top-6 left-0 right-0 flex justify-center z-20">
        <div className="bg-white border-4 border-black px-6 py-3 rounded-2xl sticker-shadow flex items-center gap-3">
          <span className="font-bold text-xl uppercase">Mission: Catch the cuties!</span>
          <div className="flex gap-1">
            {[...Array(TARGET_SCORE)].map((_, i) => (
              <Heart 
                key={i} 
                size={24} 
                className={`${i < score ? 'fill-candy-pink text-black' : 'text-gray-300'}`} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Elements */}
      <AnimatePresence>
        {items.map((item) => (
          <motion.button
            key={item.id}
            initial={{ scale: 0 }}
            animate={{ 
              x: item.x, 
              y: item.y, 
              scale: 1,
              rotate: [0, 10, -10, 0]
            }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ rotate: { duration: 0.5, repeat: Infinity } }}
            className="absolute p-4 focus:outline-none"
            onClick={(e) => {
              e.stopPropagation();
              handleCatch(item.id);
            }}
          >
            {item.type === 'heart' ? (
              <div className="bg-candy-pink p-3 rounded-full border-2 border-black sticker-shadow-sm hover:scale-110 active:scale-95 transition-transform">
                 <Heart size={40} className="text-white fill-white" />
              </div>
            ) : (
              <div className="bg-candy-yellow p-3 rounded-full border-2 border-black sticker-shadow-sm hover:scale-110 active:scale-95 transition-transform">
                <Cat size={40} className="text-black" />
              </div>
            )}
          </motion.button>
        ))}
      </AnimatePresence>
      
      {score >= TARGET_SCORE && (
         <motion.div 
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-30"
         >
           <div className="bg-white border-4 border-black p-8 rounded-2xl sticker-shadow text-center">
             <h2 className="text-3xl font-bold mb-2">Okay okay... ✨</h2>
             <p className="text-xl">One more thing 🫣</p>
           </div>
         </motion.div>
      )}
    </motion.div>
  );
};