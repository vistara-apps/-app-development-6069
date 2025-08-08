import React, { useState } from 'react';
import { CanvasEditor } from './CanvasEditor';
import { ParameterEditor } from './ParameterEditor';
import { ExportPanel } from './ExportPanel';
import { PreviewPlayer } from './PreviewPlayer';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'parameters' | 'preview' | 'export'>('parameters');
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'parameters', label: 'Parameters', icon: '⚙️', description: 'Adjust animation properties' },
    { id: 'preview', label: 'Preview', icon: '▶️', description: 'Test your animation' },
    { id: 'export', label: 'Export', icon: '📦', description: 'Download your animation' },
  ] as const;

  const handleNewProject = () => {
    setIsLoading(true);
    // Simulate project creation
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleSaveProject = () => {
    setIsLoading(true);
    // Simulate project save
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-semibold text-text-primary">Animation Studio</h2>
          <p className="text-text-secondary">Create, preview, and export your animations with AI assistance</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button 
            onClick={handleNewProject}
            disabled={isLoading}
            className="btn btn-secondary flex items-center justify-center gap-2 focus-visible"
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            )}
            New Project
          </button>
          <button 
            onClick={handleSaveProject}
            disabled={isLoading}
            className="btn btn-primary flex items-center justify-center gap-2 focus-visible"
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            )}
            Save Project
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        {/* Canvas - Takes up 2 columns on large screens */}
        <div className="xl:col-span-2 order-2 xl:order-1">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-semibold text-text-primary flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                Live Canvas
              </h3>
              <div className="flex items-center gap-4 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span>800×600</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>60 FPS</span>
                </div>
              </div>
            </div>
            <CanvasEditor variant="live" />
          </div>
        </div>

        {/* Control Panel */}
        <div className="space-y-4 order-1 xl:order-2">
          {/* Tab Navigation */}
          <div className="bg-surface-elevated rounded-lg p-1 border border-border/50">
            <div className="grid grid-cols-3 gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative px-3 py-3 rounded-md text-sm font-medium transition-all duration-200 focus-visible ${
                    activeTab === tab.id
                      ? 'bg-accent text-white shadow-lg'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                  }`}
                  aria-label={tab.description}
                  title={tab.description}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-lg">{tab.icon}</span>
                    <span className="text-xs font-medium">{tab.label}</span>
                  </div>
                  {activeTab === tab.id && (
                    <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-accent rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px] lg:min-h-[500px]">
            <div className="animate-motion-fast">
              {activeTab === 'parameters' && <ParameterEditor variant="expanded" />}
              {activeTab === 'preview' && <PreviewPlayer variant="inline" />}
              {activeTab === 'export' && <ExportPanel variant="detailed" />}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        <div className="parameter-control group hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary">Quick Presets</h4>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Bounce In', description: 'Playful entrance' },
              { name: 'Fade Out', description: 'Smooth exit' },
              { name: 'Slide Left', description: 'Directional movement' },
            ].map((preset) => (
              <button 
                key={preset.name}
                className="w-full group/preset px-3 py-2.5 bg-surface-elevated hover:bg-surface-hover text-text-primary rounded-md text-sm font-medium transition-all duration-200 border border-border/30 hover:border-border-hover focus-visible"
              >
                <div className="flex items-center justify-between">
                  <span>{preset.name}</span>
                  <svg className="w-4 h-4 text-text-muted group-hover/preset:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="text-xs text-text-muted text-left mt-1">{preset.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="parameter-control group hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary">AI Suggestions</h4>
          </div>
          <div className="space-y-3">
            {[
              { icon: '💡', text: 'Try adding a slight rotation for more dynamic feel', type: 'tip' },
              { icon: '⚡', text: 'Current easing works well for UI transitions', type: 'success' },
              { icon: '🎯', text: 'Consider reducing duration for snappier animation', type: 'optimization' },
            ].map((suggestion, index) => (
              <div key={index} className="flex items-start gap-3 p-2 rounded-md bg-surface-elevated/50 border border-border/20">
                <span className="text-sm">{suggestion.icon}</span>
                <p className="text-sm text-text-secondary leading-relaxed">{suggestion.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="parameter-control group hover:shadow-xl transition-all duration-300 md:col-span-2 xl:col-span-1">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-gradient-to-r from-success/20 to-primary/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-semibold text-text-primary">Export Status</h4>
          </div>
          <div className="space-y-3">
            {[
              { format: 'Lottie', status: 'ready', size: '2.4 KB' },
              { format: 'CSS', status: 'ready', size: '1.8 KB' },
              { format: 'JSON', status: 'ready', size: '3.1 KB' },
            ].map((item) => (
              <div key={item.format} className="flex items-center justify-between p-2 rounded-md bg-surface-elevated/50 border border-border/20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm font-medium text-text-primary">{item.format}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">{item.size}</span>
                  <span className="text-xs text-success font-medium">Ready</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
