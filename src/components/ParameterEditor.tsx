import React from 'react';
import { useStore } from '../store/useStore';
import { generateAnimationParameters, optimizeAnimation } from '../services/aiService';

interface ParameterEditorProps {
  variant?: 'compact' | 'expanded';
}

export const ParameterEditor: React.FC<ParameterEditorProps> = ({ variant = 'expanded' }) => {
  const { parameters, updateParameters } = useStore();
  const [aiPrompt, setAiPrompt] = React.useState('');
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleParameterChange = (key: keyof typeof parameters, value: number | string) => {
    updateParameters({ [key]: value });
  };

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    try {
      const aiParams = await generateAnimationParameters(aiPrompt);
      updateParameters(aiParams);
      setAiPrompt('');
    } catch (error) {
      console.error('AI generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleOptimize = async () => {
    setIsGenerating(true);
    try {
      const optimized = await optimizeAnimation(parameters);
      updateParameters(optimized);
    } catch (error) {
      console.error('Optimization failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const parameterControls = [
    { key: 'duration', label: 'Duration (ms)', min: 100, max: 5000, step: 50 },
    { key: 'delay', label: 'Delay (ms)', min: 0, max: 2000, step: 50 },
    { key: 'opacity', label: 'Opacity', min: 0, max: 1, step: 0.1 },
    { key: 'scale', label: 'Scale', min: 0.1, max: 3, step: 0.1 },
    { key: 'rotation', label: 'Rotation (deg)', min: -360, max: 360, step: 15 },
    { key: 'x', label: 'X Position', min: -200, max: 200, step: 10 },
    { key: 'y', label: 'Y Position', min: -200, max: 200, step: 10 },
    { key: 'skewX', label: 'Skew X (deg)', min: -45, max: 45, step: 5 },
    { key: 'skewY', label: 'Skew Y (deg)', min: -45, max: 45, step: 5 },
  ];

  const easingOptions = [
    'cubic-bezier(0.22,1,0.36,1)',
    'ease-in',
    'ease-out',
    'ease-in-out',
    'linear',
  ];

  if (variant === 'compact') {
    return (
      <div className="parameter-control space-y-4">
        <h3 className="text-lg font-semibold">Quick Controls</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1">Duration</label>
            <input
              type="range"
              min="100"
              max="3000"
              step="50"
              value={parameters.duration}
              onChange={(e) => handleParameterChange('duration', Number(e.target.value))}
              className="w-full"
            />
            <span className="text-xs text-gray-400">{parameters.duration}ms</span>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Scale</label>
            <input
              type="range"
              min="0.1"
              max="2"
              step="0.1"
              value={parameters.scale}
              onChange={(e) => handleParameterChange('scale', Number(e.target.value))}
              className="w-full"
            />
            <span className="text-xs text-gray-400">{parameters.scale}x</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="parameter-control space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Animation Parameters</h3>
        <button
          onClick={handleOptimize}
          disabled={isGenerating}
          className="btn btn-accent text-sm focus-visible"
        >
          {isGenerating ? (
            <>
              <div className="loading-spinner mr-2"></div>
              Optimizing...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              AI Optimize
            </>
          )}
        </button>
      </div>

      {/* AI Generation */}
      <div className="space-y-3 p-4 bg-surface-elevated/50 rounded-lg border border-border/30">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-r from-primary/20 to-accent/20 rounded-md flex items-center justify-center">
            <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h4 className="text-md font-medium text-text-primary">AI Assistant</h4>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Describe your animation (e.g., 'bouncy entrance', 'smooth fade out')"
            className="form-input flex-1 focus-visible"
            onKeyPress={(e) => e.key === 'Enter' && !isGenerating && aiPrompt.trim() && handleAIGenerate()}
          />
          <button
            onClick={handleAIGenerate}
            disabled={isGenerating || !aiPrompt.trim()}
            className="btn btn-primary focus-visible"
          >
            {isGenerating ? (
              <>
                <div className="loading-spinner mr-2"></div>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                </svg>
                Generate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Easing */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">Easing Function</label>
        <select
          value={parameters.easing}
          onChange={(e) => handleParameterChange('easing', e.target.value)}
          className="form-input w-full focus-visible"
        >
          {easingOptions.map((easing) => (
            <option key={easing} value={easing}>
              {easing}
            </option>
          ))}
        </select>
        <p className="text-xs text-text-muted">Controls the acceleration curve of your animation</p>
      </div>

      {/* Parameter Controls */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-text-primary flex items-center gap-2">
          <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
          </svg>
          Transform Properties
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {parameterControls.map(({ key, label, min, max, step }) => {
            const currentValue = parameters[key as keyof typeof parameters] as number;
            const percentage = ((currentValue - min) / (max - min)) * 100;
            
            return (
              <div key={key} className="space-y-2 p-3 bg-surface-elevated/30 rounded-lg border border-border/20">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">{label}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={min}
                      max={max}
                      step={step}
                      value={currentValue}
                      onChange={(e) => handleParameterChange(key as keyof typeof parameters, Number(e.target.value))}
                      className="w-16 px-2 py-1 text-xs form-input focus-visible"
                    />
                    <span className="text-xs text-text-muted">
                      {key === 'duration' || key === 'delay' ? 'ms' : 
                       key === 'rotation' || key === 'skewX' || key === 'skewY' ? '°' :
                       key === 'x' || key === 'y' ? 'px' : ''}
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={currentValue}
                    onChange={(e) => handleParameterChange(key as keyof typeof parameters, Number(e.target.value))}
                    className="range-slider focus-visible"
                    style={{
                      background: `linear-gradient(to right, hsl(210, 90%, 60%) 0%, hsl(210, 90%, 60%) ${percentage}%, hsl(250, 22%, 16%) ${percentage}%, hsl(250, 22%, 16%) 100%)`
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-text-muted">
                  <span>{min}</span>
                  <span>{max}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
