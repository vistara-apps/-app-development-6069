export interface User {
  id: string;
  email: string;
  subscriptionStatus: 'starter' | 'pro' | 'studio';
  preferences: Record<string, any>;
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
  canvasWidth: number;
  canvasHeight: number;
  exportFormats: string[];
  animations: Animation[];
}

export interface Animation {
  id: string;
  projectId: string;
  name: string;
  parametersJson: string;
  duration: number;
  easing: string;
  curves: any[];
  transforms: any[];
  timeline: any[];
  version: number;
  parameterSets: ParameterSet[];
}

export interface ParameterSet {
  id: string;
  animationId: string;
  parametersJson: string;
  version: number;
  createdAt: Date;
}

export interface AnimationParameters {
  duration: number;
  easing: string;
  delay: number;
  opacity: number;
  scale: number;
  rotation: number;
  x: number;
  y: number;
  skewX: number;
  skewY: number;
}

export interface ExportFormat {
  type: 'lottie' | 'css' | 'json';
  options: Record<string, any>;
}