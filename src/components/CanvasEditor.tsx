import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

interface CanvasEditorProps {
  variant?: 'live' | 'paused';
}

export const CanvasEditor: React.FC<CanvasEditorProps> = ({ variant = 'live' }) => {
  const { parameters, isPlaying } = useStore();
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant === 'paused' && !isPlaying) {
      return;
    }
  }, [variant, isPlaying]);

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

  return (
    <div className="canvas-editor w-full h-96 relative overflow-hidden">
      <div 
        ref={canvasRef}
        className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-800 relative flex items-center justify-center"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-10 grid-rows-8 h-full w-full">
            {Array.from({ length: 80 }).map((_, i) => (
              <div key={i} className="border border-gray-600"></div>
            ))}
          </div>
        </div>
        
        <motion.div
          className="w-20 h-20 bg-gradient-to-r from-accent to-primary rounded-lg shadow-lg"
          variants={motionVariants}
          initial="initial"
          animate={variant === 'live' || isPlaying ? "animate" : "initial"}
          key={`${parameters.duration}-${parameters.easing}-${parameters.opacity}`}
        />
        
        <div className="absolute top-4 left-4 text-xs text-gray-400">
          Canvas: 800x600
        </div>
        
        <div className="absolute bottom-4 right-4 text-xs text-gray-400">
          {variant === 'live' ? 'Live Preview' : isPlaying ? 'Playing' : 'Paused'}
        </div>
      </div>
    </div>
  );
};