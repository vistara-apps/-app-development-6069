import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass';
}

export const AppShell: React.FC<AppShellProps> = ({ children, variant = 'default' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shellClass = variant === 'glass' ? 'glass-effect' : 'bg-surface';
  
  return (
    <div className="min-h-screen bg-background">
      <header className={`${shellClass} border-b border-border/50 backdrop-blur-xl sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-accent to-primary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-text-primary">MotionWeave</h1>
                  <span className="text-xs text-text-muted hidden sm:block">AI Motion Editor</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a 
                href="#" 
                className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium focus-visible"
                aria-label="Projects"
              >
                Projects
              </a>
              <a 
                href="#" 
                className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium focus-visible"
                aria-label="Export"
              >
                Export
              </a>
              <a 
                href="#" 
                className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium focus-visible"
                aria-label="Help"
              >
                Help
              </a>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ConnectButton />
              </div>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-surface-elevated transition-colors duration-200 focus-visible"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle mobile menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border/50 py-4 animate-motion-base">
              <nav className="flex flex-col space-y-4">
                <a 
                  href="#" 
                  className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium px-2 py-1 focus-visible"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Projects
                </a>
                <a 
                  href="#" 
                  className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium px-2 py-1 focus-visible"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Export
                </a>
                <a 
                  href="#" 
                  className="text-text-secondary hover:text-text-primary transition-colors duration-200 font-medium px-2 py-1 focus-visible"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Help
                </a>
                <div className="pt-4 border-t border-border/30">
                  <ConnectButton />
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="animate-motion-base">
          {children}
        </div>
      </main>

      {/* Background gradient overlay */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};
