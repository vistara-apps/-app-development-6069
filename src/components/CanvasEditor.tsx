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
    <div className="canvas-editor w-full h-96 relative overflow-hidden group">
      <div 
        ref={canvasRef}
        className="w-full h-full bg-gradient-to-br from-surface to-surface-elevated relative flex items-center justify-center"
      >
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
          <div className="grid grid-cols-16 grid-rows-12 h-full w-full">
            {Array.from({ length: 192 }).map((_, i) => (
              <div key={i} className="border border-border/30"></div>
            ))}
          </div>
        </div>

        {/* Center guides */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-20 transition-opacity duration-300">
          <div className="absolute w-full h-px bg-accent/50"></div>
          <div className="absolute h-full w-px bg-accent/50"></div>
        </div>
        
        {/* Animated Element */}
        <motion.div
          className="relative w-20 h-20 bg-gradient-to-r from-accent to-primary rounded-lg shadow-xl cursor-pointer group/element"
          variants={motionVariants}
          initial="initial"
          animate={variant === 'live' || isPlaying ? "animate" : "initial"}
          key={`${parameters.duration}-${parameters.easing}-${parameters.opacity}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Element glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary rounded-lg blur-md opacity-50 group-hover/element:opacity-75 transition-opacity duration-300"></div>
          <div className="relative w-full h-full bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
            <svg className="w-8 h-8 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </div>
        </motion.div>

        {/* Canvas Controls */}
        <div className="absolute top-4 left-4 flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30">
            <svg className="w-3 h-3 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            <span className="text-xs text-text-muted font-medium">800×600</span>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30">
          <div className={`w-2 h-2 rounded-full ${
            variant === 'live' || isPlaying ? 'bg-success animate-pulse' : 'bg-text-muted'
          }`}></div>
          <span className="text-xs text-text-muted font-medium">
            {variant === 'live' ? 'Live Preview' : isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>

        {/* Canvas Tools */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="p-2 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30 hover:bg-surface-hover transition-colors focus-visible">
            <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
            </svg>
          </button>
          <button className="p-2 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30 hover:bg-surface-hover transition-colors focus-visible">
            <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10h-3m0 0H7m3 0v3m0-3V7" />
            </svg>
          </button>
          <button className="p-2 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30 hover:bg-surface-hover transition-colors focus-visible">
            <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Performance Info */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-surface-elevated/80 backdrop-blur-sm rounded-lg border border-border/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className="w-3 h-3 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-xs text-text-muted font-medium">60 FPS</span>
        </div>
      </div>
    </div>
  );
};
