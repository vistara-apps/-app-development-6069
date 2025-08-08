import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

interface PreviewPlayerProps {
  variant?: 'inline' | 'modal';
}

export const PreviewPlayer: React.FC<PreviewPlayerProps> = ({ variant = 'inline' }) => {
  const { parameters, isPlaying, setIsPlaying } = useStore();
  const [playCount, setPlayCount] = useState(0);

  const handlePlay = () => {
    setIsPlaying(true);
    setPlayCount(prev => prev + 1);
    
    setTimeout(() => {
      setIsPlaying(false);
    }, parameters.duration + parameters.delay + 100);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setPlayCount(prev => prev + 1);
  };

  const motionVariants = {
    initial: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      rotate: 0,
      skewX: 0,
      skewY: 0,
    },
    animate: {
      opacity: parameters.opacity,
      scale: parameters.scale,
      x: parameters.x,
      y: parameters.y,
      rotate: parameters.rotation,
      skewX: parameters.skewX,
      skewY: parameters.skewY,
      transition: {
        duration: parameters.duration / 1000,
        ease: parameters.easing === 'cubic-bezier(0.22,1,0.36,1)' ? [0.22, 1, 0.36, 1] : 'easeInOut',
        delay: parameters.delay / 1000,
      }
    }
  };

  const content = (
    <div className="parameter-control space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Animation Preview</h3>
        <div className="flex space-x-2">
          <button
            onClick={handlePlay}
            disabled={isPlaying}
            className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-500 disabled:opacity-50"
          >
            ▶ Play
          </button>
          <button
            onClick={handleStop}
            disabled={!isPlaying}
            className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-500 disabled:opacity-50"
          >
            ⏹ Stop
          </button>
        </div>
      </div>

      <div className="bg-gray-900 rounded-lg p-6 relative overflow-hidden h-48 flex items-center justify-center">
        <motion.div
          className="w-16 h-16 bg-gradient-to-r from-accent to-primary rounded-lg shadow-lg"
          variants={motionVariants}
          initial="initial"
          animate={isPlaying ? "animate" : "initial"}
          key={playCount}
        />
        
        <div className="absolute top-2 left-2 text-xs text-gray-400">
          Preview Area
        </div>
        
        <div className="absolute bottom-2 right-2 text-xs text-gray-400">
          {isPlaying ? `Playing (${parameters.duration}ms)` : 'Stopped'}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-400">Duration:</span>
          <span className="ml-2 text-white">{parameters.duration}ms</span>
        </div>
        <div>
          <span className="text-gray-400">Delay:</span>
          <span className="ml-2 text-white">{parameters.delay}ms</span>
        </div>
        <div>
          <span className="text-gray-400">Easing:</span>
          <span className="ml-2 text-white">{parameters.easing.split('(')[0]}</span>
        </div>
        <div>
          <span className="text-gray-400">Plays:</span>
          <span className="ml-2 text-white">{Math.floor(playCount / 2)}</span>
        </div>
      </div>

      <div className="bg-gray-800/50 rounded p-3">
        <h5 className="text-sm font-medium text-gray-200 mb-2">Current Transform</h5>
        <div className="text-xs text-gray-400 space-y-1">
          <div>Scale: {parameters.scale}x</div>
          <div>Rotation: {parameters.rotation}°</div>
          <div>Position: ({parameters.x}, {parameters.y})</div>
          <div>Opacity: {parameters.opacity}</div>
          <div>Skew: ({parameters.skewX}°, {parameters.skewY}°)</div>
        </div>
      </div>
    </div>
  );

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-surface rounded-lg p-6 max-w-md w-full mx-4">
          {content}
          <button
            onClick={() => setIsPlaying(false)}
            className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
          >
            Close Preview
          </button>
        </div>
      </div>
    );
  }

  return content;
};