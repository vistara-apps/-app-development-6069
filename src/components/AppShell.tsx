import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

export const AppShell: React.FC<AppShellProps> = ({ children, variant = 'default' }) => {
  const shellClass = variant === 'glass' ? 'glass-effect' : 'bg-surface';
  
  return (
    <div className="min-h-screen bg-background">
      <header className={`${shellClass} border-b border-white/10 px-6 py-4`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-semibold text-white">MotionWeave</h1>
            <span className="text-sm text-gray-400">AI Motion Editor</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Projects</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Export</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Help</a>
            </nav>
            <ConnectButton />
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};