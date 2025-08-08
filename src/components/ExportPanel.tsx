import React, { useState } from 'react';
import { exportAnimation, downloadExport } from '../services/exportService';
import { useStore } from '../store/useStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface ExportPanelProps {
  variant?: 'minimal' | 'detailed';
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ variant = 'detailed' }) => {
  const { parameters, exportFormats } = useStore();
  const { createSession } = usePaymentContext();
  const [selectedFormat, setSelectedFormat] = useState<'lottie' | 'css' | 'json'>('lottie');
  const [exportPreview, setExportPreview] = useState<string>('');
  const [isExporting, setIsExporting] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const handlePreview = () => {
    try {
      const preview = exportAnimation(parameters, selectedFormat);
      setExportPreview(preview);
    } catch (error) {
      console.error('Preview failed:', error);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const content = exportAnimation(parameters, selectedFormat);
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `motionweave-animation-${timestamp}.${selectedFormat === 'lottie' ? 'json' : selectedFormat}`;
      
      downloadExport(content, filename, selectedFormat);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePremiumExport = async () => {
    try {
      await createSession('$2');
      setIsPaid(true);
      handleExport();
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (variant === 'minimal') {
    return (
      <div className="parameter-control space-y-4">
        <h3 className="text-lg font-semibold">Quick Export</h3>
        <div className="flex space-x-2">
          <select
            value={selectedFormat}
            onChange={(e) => setSelectedFormat(e.target.value as 'lottie' | 'css' | 'json')}
            className="flex-1 px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white"
          >
            <option value="lottie">Lottie JSON</option>
            <option value="css">CSS Animation</option>
            <option value="json">JSON Data</option>
          </select>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-accent text-white rounded hover:bg-accent/80 disabled:opacity-50"
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="parameter-control space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Export Animation</h3>
        <span className="text-sm text-gray-400">Ready for production</span>
      </div>

      {/* Format Selection */}
      <div className="space-y-3">
        <h4 className="text-md font-medium text-gray-200">Export Format</h4>
        <div className="grid grid-cols-3 gap-3">
          {(['lottie', 'css', 'json'] as const).map((format) => (
            <button
              key={format}
              onClick={() => setSelectedFormat(format)}
              className={`p-3 rounded border-2 transition-colors ${
                selectedFormat === format
                  ? 'border-accent bg-accent/20 text-accent'
                  : 'border-gray-600 bg-gray-800/50 text-gray-300 hover:border-gray-500'
              }`}
            >
              <div className="text-sm font-medium capitalize">{format}</div>
              <div className="text-xs text-gray-400 mt-1">
                {format === 'lottie' && 'After Effects compatible'}
                {format === 'css' && 'Web animations'}
                {format === 'json' && 'Raw parameters'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-md font-medium text-gray-200">Preview</h4>
          <button
            onClick={handlePreview}
            className="px-3 py-1 bg-gray-700 text-white rounded text-sm hover:bg-gray-600"
          >
            Generate Preview
          </button>
        </div>
        
        {exportPreview && (
          <div className="bg-gray-900 rounded p-4 max-h-64 overflow-auto">
            <pre className="text-xs text-gray-300 whitespace-pre-wrap">
              {exportPreview.length > 1000 
                ? exportPreview.slice(0, 1000) + '\n... (truncated for preview)'
                : exportPreview
              }
            </pre>
          </div>
        )}
      </div>

      {/* Export Actions */}
      <div className="space-y-3">
        <div className="flex space-x-3">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex-1 px-4 py-3 bg-primary text-white rounded hover:bg-primary/80 disabled:opacity-50 font-medium"
          >
            {isExporting ? 'Exporting...' : `Export ${selectedFormat.toUpperCase()}`}
          </button>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={isPaid ? handleExport : handlePremiumExport}
            disabled={isExporting}
            className="flex-1 px-4 py-3 bg-accent text-white rounded hover:bg-accent/80 disabled:opacity-50 font-medium"
          >
            {isPaid ? 'Download Premium' : 'Premium Export ($2)'}
          </button>
        </div>
        
        <div className="text-xs text-gray-400 space-y-1">
          <p>• Free exports include watermark</p>
          <p>• Premium exports are clean and production-ready</p>
          <p>• All formats include optimization and minification</p>
        </div>
      </div>

      {/* Export Stats */}
      <div className="bg-gray-800/50 rounded p-3">
        <h5 className="text-sm font-medium text-gray-200 mb-2">Export Statistics</h5>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-gray-400">Duration:</span>
            <span className="ml-2 text-white">{parameters.duration}ms</span>
          </div>
          <div>
            <span className="text-gray-400">Easing:</span>
            <span className="ml-2 text-white">{parameters.easing.split('(')[0]}</span>
          </div>
          <div>
            <span className="text-gray-400">Transforms:</span>
            <span className="ml-2 text-white">
              {Object.entries(parameters).filter(([key, value]) => 
                key !== 'duration' && key !== 'easing' && key !== 'delay' && value !== 0 && value !== 1
              ).length}
            </span>
          </div>
          <div>
            <span className="text-gray-400">File Size:</span>
            <span className="ml-2 text-white">~{Math.round(JSON.stringify(parameters).length / 1024 * 2)}KB</span>
          </div>
        </div>
      </div>
    </div>
  );
};