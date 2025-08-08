import React, { useState } from 'react';
import { CanvasEditor } from './CanvasEditor';
import { ParameterEditor } from './ParameterEditor';
import { ExportPanel } from './ExportPanel';
import { PreviewPlayer } from './PreviewPlayer';

export const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'parameters' | 'preview' | 'export'>('parameters');

  const tabs = [
    { id: 'parameters', label: 'Parameters', icon: '⚙️' },
    { id: 'preview', label: 'Preview', icon: '▶️' },
    { id: 'export', label: 'Export', icon: '📦' },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">Animation Studio</h2>
          <p className="text-gray-400 mt-1">Create, preview, and export your animations</p>
        </div>
        
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-surface border border-gray-600 text-white rounded hover:bg-gray-700 transition-colors">
            New Project
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary/80 transition-colors">
            Save Project
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas - Takes up 2 columns on large screens */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Live Canvas</h3>
              <div className="flex space-x-2 text-sm text-gray-400">
                <span>800×600</span>
                <span>•</span>
                <span>60 FPS</span>
              </div>
            </div>
            <CanvasEditor variant="live" />
          </div>
        </div>

        {/* Control Panel */}
        <div className="space-y-4">
          {/* Tab Navigation */}
          <div className="flex bg-surface rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-3 py-2 rounded text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-96">
            {activeTab === 'parameters' && <ParameterEditor variant="expanded" />}
            {activeTab === 'preview' && <PreviewPlayer variant="inline" />}
            {activeTab === 'export' && <ExportPanel variant="detailed" />}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="parameter-control">
          <h4 className="font-medium text-white mb-2">Quick Presets</h4>
          <div className="space-y-2">
            <button className="w-full px-3 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-600">
              Bounce In
            </button>
            <button className="w-full px-3 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-600">
              Fade Out
            </button>
            <button className="w-full px-3 py-2 bg-gray-700 text-white rounded text-sm hover:bg-gray-600">
              Slide Left
            </button>
          </div>
        </div>

        <div className="parameter-control">
          <h4 className="font-medium text-white mb-2">AI Suggestions</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <p>💡 Try adding a slight rotation for more dynamic feel</p>
            <p>⚡ Current easing works well for UI transitions</p>
            <p>🎯 Consider reducing duration for snappier animation</p>
          </div>
        </div>

        <div className="parameter-control">
          <h4 className="font-medium text-white mb-2">Export Ready</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">Lottie</span>
              <span className="text-green-400">✓ Ready</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">CSS</span>
              <span className="text-green-400">✓ Ready</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-300">JSON</span>
              <span className="text-green-400">✓ Ready</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};