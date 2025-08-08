import { create } from 'zustand';
import { User, Project, Animation, AnimationParameters } from '../types';

interface Store {
  user: User | null;
  currentProject: Project | null;
  currentAnimation: Animation | null;
  parameters: AnimationParameters;
  isPlaying: boolean;
  exportFormats: string[];
  
  // Actions
  setUser: (user: User | null) => void;
  setCurrentProject: (project: Project | null) => void;
  setCurrentAnimation: (animation: Animation | null) => void;
  updateParameters: (params: Partial<AnimationParameters>) => void;
  setIsPlaying: (playing: boolean) => void;
  setExportFormats: (formats: string[]) => void;
}

export const useStore = create<Store>((set) => ({
  user: null,
  currentProject: null,
  currentAnimation: null,
  parameters: {
    duration: 1000,
    easing: 'cubic-bezier(0.22,1,0.36,1)',
    delay: 0,
    opacity: 1,
    scale: 1,
    rotation: 0,
    x: 0,
    y: 0,
    skewX: 0,
    skewY: 0,
  },
  isPlaying: false,
  exportFormats: ['lottie', 'css', 'json'],
  
  setUser: (user) => set({ user }),
  setCurrentProject: (project) => set({ currentProject: project }),
  setCurrentAnimation: (animation) => set({ currentAnimation: animation }),
  updateParameters: (params) => set((state) => ({ 
    parameters: { ...state.parameters, ...params } 
  })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setExportFormats: (formats) => set({ exportFormats: formats }),
}));