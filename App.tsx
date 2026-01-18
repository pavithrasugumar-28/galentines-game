import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Scene } from './types';
import { Scene0Intro } from './components/Scene0Intro';
import { Scene1Summon } from './components/Scene1Summon';
import { Scene2Game } from './components/Scene2Game';
import { Scene3BuildUp } from './components/Scene3BuildUp';
import { Scene4Question } from './components/Scene4Question';
import { Scene5Drawer } from './components/Scene5Drawer';

export default function App() {
  const [currentScene, setCurrentScene] = useState<Scene>(Scene.INTRO);
  const [userName, setUserName] = useState('');
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    // Check local time for mood
    const hour = new Date().getHours();
    setIsNight(hour >= 18 || hour < 6);

    // Check for saved name
    const savedName = localStorage.getItem('galentine_name');
    if (savedName) {
      setUserName(savedName);
      // Optional: skip intro if name exists, but for the full experience we let them confirm
    }
  }, []);

  const handleIntroComplete = (name: string) => {
    setUserName(name);
    localStorage.setItem('galentine_name', name);
    setCurrentScene(Scene.SUMMONED);
  };

  // Helper to advance scenes
  const nextScene = () => {
    switch (currentScene) {
      case Scene.INTRO:
        // handled by specific callback
        break;
      case Scene.SUMMONED:
        setCurrentScene(Scene.CHAOS_TASK);
        break;
      case Scene.CHAOS_TASK:
        setCurrentScene(Scene.BUILD_UP);
        break;
      case Scene.BUILD_UP:
        setCurrentScene(Scene.THE_QUESTION);
        break;
      case Scene.THE_QUESTION:
        setCurrentScene(Scene.DRAWER);
        break;
      case Scene.DRAWER:
        // End state
        break;
    }
  };

  return (
    <div className={`relative w-full h-screen overflow-hidden font-sans transition-colors duration-1000 ${isNight ? 'bg-night-bg' : 'bg-candy-lilac'}`}>
      <AnimatePresence mode="wait">
        {currentScene === Scene.INTRO && (
          <Scene0Intro key="scene0" onNext={handleIntroComplete} isNight={isNight} />
        )}
        {currentScene === Scene.SUMMONED && (
          <Scene1Summon key="scene1" onNext={nextScene} />
        )}
        {currentScene === Scene.CHAOS_TASK && (
          <Scene2Game key="scene2" onNext={nextScene} />
        )}
        {currentScene === Scene.BUILD_UP && (
          <Scene3BuildUp key="scene3" onNext={nextScene} />
        )}
        {currentScene === Scene.THE_QUESTION && (
          <Scene4Question key="scene4" onNext={nextScene} userName={userName} />
        )}
        {currentScene === Scene.DRAWER && (
          <Scene5Drawer key="scene5" userName={userName} />
        )}
      </AnimatePresence>
    </div>
  );
}