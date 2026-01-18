import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { Sparkles } from 'lucide-react';

interface Scene0Props {
  onNext: (name: string) => void;
  isNight: boolean;
}

export const Scene0Intro: React.FC<Scene0Props> = ({ onNext, isNight }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onNext(name.trim());
    }
  };

  return (
    <motion.div 
      className={`absolute inset-0 flex flex-col items-center justify-center p-6 ${isNight ? 'bg-night-bg text-white' : 'bg-candy-yellow text-black'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full text-center"
      >
        <Sparkles size={48} className={`mx-auto mb-6 ${isNight ? 'text-night-accent' : 'text-candy-pink'}`} />
        
        <h1 className="text-4xl md:text-5xl font-bold mb-8">
          Wait, who is this?
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input 
            type="text" 
            placeholder="Your name..." 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full text-center text-2xl p-4 rounded-xl border-4 border-black sticker-shadow focus:outline-none focus:scale-105 transition-transform text-black"
            autoFocus
          />
          
          {name.trim() && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button type="submit" className="w-full">
                It's me! ✨
              </Button>
            </motion.div>
          )}
        </form>
      </motion.div>
    </motion.div>
  );
};