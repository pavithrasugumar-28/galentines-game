import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, Star, Heart, X, Image as ImageIcon } from 'lucide-react';
import { Letter } from '../types';

interface Scene5DrawerProps {
  userName: string;
}

export const Scene5Drawer: React.FC<Scene5DrawerProps> = ({ userName }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  // Future date: 1 year from now
  const futureDate = new Date(2027, 1, 14);

  const letters: Letter[] = [
    {
      id: '1',
      title: 'For You',
      previewText: 'Read me first...',
      date: new Date().toLocaleDateString(),
      content: `Dearest ${userName},\n\nIf you are reading this, it means you said YES! (Or you clicked the button really fast).\n\nHaving you in my life is like finding the extra fry at the bottom of the bag. You bring so much chaos and joy. Let's make this Galentine's Day absolutely legendary.\n\nLove always,\nYours Pavi`,
      image: '/images/letter4.png'
    },
    {
      id: '2',
      title: 'Core Memory',
      previewText: 'Remember this?',
      date: 'Chaos',
      content: `Do you remember this day? We laughed so hard our stomachs hurt. I'm keeping this memory safe in this little box forever.\n\n Thank you for being my partner in crime and my forever Galentine.`,
      image: '/images/letter3.jpeg'
    },
     {
      id: '3',
      title: '10 Reasons',
      previewText: 'Why you rule',
      date: 'Today',
      content: `1. You make me feel seen\n2. You’re loyal in ways that matter\n3. You share your fries.\n4. You get my weird humor.\n5. You're fiercely loyal.\n6. You're brave.\n7. Your playlist game is strong.\n8. You’re effortlessly cute\n9. You feel like a safe space\n10. Your presence is comforting`,
    },
    {
      id: '4',
      title: 'Sticker Stash',
      previewText: 'Cute cats inside!',
      date: 'Unlocked',
      content: '',
      isStickerPack: true
    },
    {
      id: '5',
      title: 'Time Capsule',
      previewText: 'Do not open yet!',
      date: futureDate.toLocaleDateString(),
      content: `Hello from the past!\n\nIf you're reading this, it's been a whole year. I hope we've made even more memories since then. Call me immediately after reading this!`,
      unlockDate: futureDate
    }
  ];

  useEffect(() => {
    // Auto open drawer slightly after entry to simulate "presentation"
    const timer = setTimeout(() => setIsOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleLetterClick = (letter: Letter) => {
    if (letter.unlockDate && new Date() < letter.unlockDate) {
      return; 
    }
    setSelectedLetter(letter);
  };

  return (
    <div className="absolute inset-0 bg-[#3e2723] overflow-hidden flex flex-col items-center justify-end">
      {/* Table/Surface Texture */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>
      
      {/* Top Ambience */}
      <div className="absolute top-0 left-0 right-0 h-1/4 flex items-center justify-center z-0">
        <div className="text-center p-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl md:text-6xl font-handwriting font-bold text-[#d7ccc8] drop-shadow-lg"
          >
            {userName}'s Memory Box
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-[#a1887f] font-sans text-sm mt-2 tracking-widest uppercase"
          >
            Tap to open your keepsakes
          </motion.p>
        </div>
      </div>

      {/* The Wooden Drawer Container */}
      <motion.div 
        className="w-full max-w-5xl h-[85%] bg-[#5d4037] rounded-t-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.6)] relative z-10 flex flex-col border-t-[12px] border-[#4e342e]"
        initial={{ y: '90%' }}
        animate={{ y: isOpen ? '10%' : '88%' }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        onClick={() => !isOpen && setIsOpen(true)}
      >
        {/* Wood Texture on Drawer */}
        <div className="absolute inset-0 rounded-t-[2rem] opacity-30 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] pointer-events-none"></div>

        {/* Handle / Hardware */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center group cursor-pointer">
           {/* Metal Plate */}
           <div className="w-32 h-10 bg-gradient-to-b from-yellow-600 to-yellow-800 rounded-lg shadow-lg border border-yellow-900/50 flex items-center justify-center">
             <div className="w-24 h-1 bg-black/20 rounded-full"></div>
           </div>
           {/* Handle Loop */}
           <div className="w-24 h-12 border-4 border-yellow-700 rounded-b-full -mt-5 z-[-1] shadow-md group-hover:translate-y-1 transition-transform"></div>
        </div>

        {/* Inner Box Content Area (The Velvet Lining) */}
        <div className="flex-1 m-4 md:m-6 mt-8 bg-[#3e2723] rounded-[1.5rem] shadow-inner border border-white/5 overflow-y-auto relative">
          
          {/* Letters Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 p-6 md:p-8 pb-24">
            {letters.map((letter, index) => {
              const isLocked = letter.unlockDate && new Date() < letter.unlockDate;
              // Randomized rotation for "messy box" feel
              const rotation = index % 2 === 0 ? 2 : -2;
              
              return (
                <motion.div
                  key={letter.id}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 0.8 + (index * 0.15), type: "spring" }}
                  whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                  onClick={() => handleLetterClick(letter)}
                  className={`
                    relative aspect-[3/4] md:aspect-[4/3] bg-[#f5f5f5] shadow-lg rounded-sm cursor-pointer p-4 flex flex-col justify-between
                    ${isLocked ? 'opacity-80 grayscale brightness-90' : 'hover:shadow-2xl hover:brightness-105'}
                    transition-all duration-300
                  `}
                  style={{ rotate: `${rotation}deg` }}
                >
                   {/* Paper Texture overlay */}
                   <div className="absolute inset-0 bg-paper opacity-50 pointer-events-none rounded-sm"></div>

                   {/* Envelope/Stamp styling details */}
                   <div className="absolute top-2 right-2 opacity-30">
                     {isLocked ? <Lock size={20} /> : <div className="w-8 h-10 border-2 border-black/20" />}
                   </div>

                   <div className="flex-1 flex flex-col items-center justify-center text-center z-10 space-y-3">
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-black/5 flex items-center justify-center">
                        {isLocked ? (
                          <Lock className="text-gray-500" size={24} />
                        ) : letter.isStickerPack ? (
                          <Star className="text-yellow-500 fill-current" size={28} />
                        ) : letter.image ? (
                          <ImageIcon className="text-blue-400" size={28} />
                        ) : (
                          <Mail className="text-pink-400" size={28} />
                        )}
                      </div>
                      
                      <div>
                        <h3 className="font-handwriting text-xl md:text-2xl font-bold text-gray-800 leading-tight">
                          {letter.title}
                        </h3>
                        <p className="font-sans text-xs text-gray-400 mt-1 uppercase tracking-wide">
                          {letter.previewText}
                        </p>
                      </div>
                   </div>

                   {/* Bottom info */}
                   <div className="border-t border-dashed border-gray-300 pt-2 flex justify-between items-center z-10">
                     <span className="text-[10px] text-gray-400 font-mono">{letter.date}</span>
                     {isLocked && <span className="text-[10px] font-bold text-red-400 bg-red-50 px-1 rounded">LOCKED</span>}
                   </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Letter Modal (Reading View) */}
      <AnimatePresence>
        {selectedLetter && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLetter(null)}
          >
            <motion.div 
              className="bg-[#fdfbf7] max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-sm shadow-2xl relative p-8 md:p-12"
              initial={{ scale: 0.9, y: 50, rotateX: 10 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedLetter(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-20"
              >
                <X size={24} className="text-gray-500" />
              </button>

              {/* Fold Line Effect */}
              <div className="absolute top-0 left-12 bottom-0 w-px bg-black/5 pointer-events-none"></div>

              {/* Content Switching */}
              {selectedLetter.isStickerPack ? (
                 <StickerContent />
              ) : (
                <div className="flex flex-col gap-6 relative z-10">
                   {/* Header */}
                   <div className="flex justify-between items-end border-b-2 border-gray-100 pb-6">
                      <div>
                        <h2 className="text-4xl md:text-5xl font-handwriting font-bold text-gray-800">{selectedLetter.title}</h2>
                        <div className="mt-2 text-xs font-mono text-gray-400 uppercase tracking-widest flex items-center gap-2">
                           <span>From: The Drawer</span>
                           <span>•</span>
                           <span>{selectedLetter.date}</span>
                        </div>
                      </div>
                      {/* Fake Stamp */}
                      <div className="w-16 h-20 border-4 border-double border-red-200 rotate-12 flex items-center justify-center opacity-50">
                        <Heart size={24} className="text-red-300" />
                      </div>
                   </div>
                   
                   {/* Optional Image */}
                   {selectedLetter.image && (
                     <div className="self-center p-3 bg-white shadow-md border border-gray-200 -rotate-1 w-full max-w-sm">
                        <img src={selectedLetter.image} alt="Memory" className="w-full h-auto grayscale-[20%] contrast-110" />
                     </div>
                   )}

                   {/* Body Text */}
                   <div className="py-4">
                     <p className="font-handwriting text-2xl md:text-3xl leading-relaxed text-gray-700 whitespace-pre-wrap">
                       {selectedLetter.content}
                     </p>
                   </div>

                   {/* Footer */}
                   <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                      <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">
                        Handcrafted for {userName}
                      </p>
                   </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Internal Sticker Component
const StickerContent = () => {
  const stickers = [
    { id: 1, url: 'https://robohash.org/happy?set=set4&size=150x150', color: 'bg-candy-lilac', label: 'Happy Paws', rotate: -5 },
    { id: 2, url: 'https://robohash.org/love?set=set4&size=150x150', color: 'bg-white', label: 'Smitten Kitten', rotate: 3 },
    { id: 3, url: 'https://robohash.org/cool?set=set4&size=150x150', color: 'bg-candy-blue', label: 'Too Cool', rotate: -2 },
    { id: 4, url: 'https://robohash.org/derp?set=set4&size=150x150', color: 'bg-candy-mint', label: 'Derp Mode', rotate: 6 },
    { id: 5, url: 'https://robohash.org/sleepy?set=set4&size=150x150', color: 'bg-candy-yellow', label: 'Nap King', rotate: -4 },
    { id: 6, url: 'https://robohash.org/angry?set=set4&size=150x150', color: 'bg-candy-pink', label: 'Spicy Bean', rotate: 2 },
  ];

  return (
    <div className="text-center">
      <h2 className="text-3xl font-black mb-2 text-candy-pink drop-shadow-sm stroke-black">YOUR CAT STASH</h2>
      <p className="text-gray-400 mb-8 font-mono text-xs uppercase">Collect them all (spiritually)</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stickers.map((sticker) => (
          <div
            key={sticker.id}
            className={`aspect-square rounded-xl border-2 border-black flex flex-col items-center justify-center ${sticker.color} p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer group`}
            style={{ rotate: `${sticker.rotate}deg` }}
          >
             <div className="relative w-24 h-24 mb-2 transition-transform group-hover:scale-110">
                <img 
                  src={sticker.url} 
                  alt={sticker.label}
                  className="w-full h-full object-contain drop-shadow-md"
                />
             </div>
             <span className="font-bold text-center text-xs md:text-sm uppercase tracking-tight">{sticker.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};