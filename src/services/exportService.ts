import { AnimationParameters } from '../types';

export const generateLottieExport = (parameters: AnimationParameters) => {
  const lottieData = {
    v: "5.7.4",
    fr: 60,
    ip: 0,
    op: parameters.duration / 16.67, // Convert ms to frames
    w: 800,
    h: 600,
    nm: "MotionWeave Animation",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "Shape Layer",
        sr: 1,
        ks: {
          o: { a: 0, k: parameters.opacity * 100 },
          r: { a: 0, k: parameters.rotation },
          p: { a: 0, k: [400 + parameters.x, 300 + parameters.y] },
          a: { a: 0, k: [0, 0] },
          s: { a: 0, k: [parameters.scale * 100, parameters.scale * 100] }
        },
        ao: 0,
        shapes: [
          {
            ty: "rc",
            d: 1,
            s: { a: 0, k: [100, 100] },
            p: { a: 0, k: [0, 0] },
            r: { a: 0, k: 0 }
          }
        ],
        ip: 0,
        op: parameters.duration / 16.67,
        st: 0
      }
    ]
  };
  
  return JSON.stringify(lottieData, null, 2);
};

export const generateCSSExport = (parameters: AnimationParameters) => {
  const easingMap: Record<string, string> = {
    'cubic-bezier(0.22,1,0.36,1)': 'cubic-bezier(0.22, 1, 0.36, 1)',
    'ease-in': 'ease-in',
    'ease-out': 'ease-out',
    'ease-in-out': 'ease-in-out',
    'linear': 'linear'
  };

  return `
.motion-element {
  animation: motionweave-animation ${parameters.duration}ms ${easingMap[parameters.easing] || parameters.easing} ${parameters.delay}ms;
}

@keyframes motionweave-animation {
  0% {
    opacity: 1;
    transform: translate(0px, 0px) scale(1) rotate(0deg) skew(0deg, 0deg);
  }
  100% {
    opacity: ${parameters.opacity};
    transform: translate(${parameters.x}px, ${parameters.y}px) scale(${parameters.scale}) rotate(${parameters.rotation}deg) skew(${parameters.skewX}deg, ${parameters.skewY}deg);
  }
}
  `.trim();
};

export const generateJSONExport = (parameters: AnimationParameters) => {
  return JSON.stringify({
    type: "motion-animation",
    version: "1.0",
    parameters,
    metadata: {
      exported: new Date().toISOString(),
      tool: "MotionWeave"
    }
  }, null, 2);
};

export const exportAnimation = (parameters: AnimationParameters, format: 'lottie' | 'css' | 'json') => {
  switch (format) {
    case 'lottie':
      return generateLottieExport(parameters);
    case 'css':
      return generateCSSExport(parameters);
    case 'json':
      return generateJSONExport(parameters);
    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};

export const downloadExport = (content: string, filename: string, format: string) => {
  const mimeTypes = {
    lottie: 'application/json',
    css: 'text/css',
    json: 'application/json'
  };
  
  const blob = new Blob([content], { 
    type: mimeTypes[format as keyof typeof mimeTypes] || 'text/plain' 
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};