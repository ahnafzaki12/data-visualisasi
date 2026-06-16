import React from 'react';
import Sidebar from './Sidebar';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-surface flex text-text-muted font-sans antialiased selection:bg-accent-bg selection:text-accent">
            {/* Main Application Structure */}
            <div className="w-full flex bg-surface">

                {/* Sidebar Component */}
                <Sidebar />

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col min-w-0 min-h-screen max-h-screen overflow-hidden bg-bg-secondary relative">
                    
                    {/* Background Grid Pattern */}
                    <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

                    {/* Header (Futuristic Top Bar) */}
                    <header className="h-16 shrink-0 border-b border-border px-6 flex items-center justify-between sticky top-0 backdrop-blur-md z-10"
                        style={{ background: 'var(--header-bg)' }}>
                        
                        <div className="flex items-center gap-3">
                            <div className="relative flex items-center justify-center w-6 h-6">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-20 animate-pulse-slow"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </div>
                            <span className="text-xs font-mono tracking-[0.2em] text-text-muted uppercase">
                                System Status: <span className="text-[#22c55e] font-semibold">Nominal</span>
                            </span>
                        </div>

                        {/* Right side indicators */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 max-md:hidden">
                                <span className="w-1 h-3 rounded-sm bg-accent opacity-40"></span>
                                <span className="w-1 h-3 rounded-sm bg-accent opacity-70"></span>
                                <span className="w-1 h-3 rounded-sm bg-accent"></span>
                            </div>
                            <div className="text-xs font-mono bg-code-bg px-3 py-1.5 rounded-md border border-border text-text-primary shadow-sm hover:border-accent-border transition-colors cursor-default">
                                v2.0.4-beta
                            </div>
                        </div>
                    </header>

                    {/* Page Content Area */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 relative z-0 scroll-smooth">
                        <div className="max-w-7xl mx-auto h-full flex flex-col">
                            {children}
                        </div>
                    </div>
                </main>

            </div>
        </div>
    );
}