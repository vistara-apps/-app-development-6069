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
        <h3 className="text-lg font-semibold">Animation Parameters</h3>
        <button
          onClick={handleOptimize}
          disabled={isGenerating}
          className="px-3 py-1 bg-accent text-white rounded text-sm hover:bg-accent/80 disabled:opacity-50"
        >
          {isGenerating ? 'Optimizing...' : 'AI Optimize'}
        </button>
      </div>

      {/* AI Generation */}
      <div className="space-y-3">
        <h4 className="text-md font-medium text-gray-200">AI Assistant</h4>
        <div className="flex space-x-2">
          <input
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Describe your animation (e.g., 'bouncy entrance', 'smooth fade out')"
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white placeholder-gray-400"
          />
          <button
            onClick={handleAIGenerate}
            disabled={isGenerating || !aiPrompt.trim()}
            className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/80 disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>

      {/* Easing */}
      <div>
        <label className="block text-sm text-gray-300 mb-2">Easing</label>
        <select
          value={parameters.easing}
          onChange={(e) => handleParameterChange('easing', e.target.value)}
          className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white"
        >
          {easingOptions.map((easing) => (
            <option key={easing} value={easing}>
              {easing}
            </option>
          ))}
        </select>
      </div>

      {/* Parameter Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {parameterControls.map(({ key, label, min, max, step }) => (
          <div key={key}>
            <label className="block text-sm text-gray-300 mb-1">{label}</label>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={parameters[key as keyof typeof parameters] as number}
              onChange={(e) => handleParameterChange(key as keyof typeof parameters, Number(e.target.value))}
              className="w-full mb-1"
            />
            <div className="flex justify-between items-center">
              <input
                type="number"
                min={min}
                max={max}
                step={step}
                value={parameters[key as keyof typeof parameters] as number}
                onChange={(e) => handleParameterChange(key as keyof typeof parameters, Number(e.target.value))}
                className="w-20 px-2 py-1 bg-gray-800 border border-gray-600 rounded text-xs text-white"
              />
              <span className="text-xs text-gray-400">{min} - {max}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};