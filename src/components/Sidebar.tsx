import { useState } from 'react';
import {
    Home,
    BarChart2,
    PieChart,
    TrendingUp,
    Database,
    Settings,
    ChevronRight,
    Zap,
} from 'lucide-react';

interface MenuItem {
    name: string;
    icon: React.ElementType;
    href: string;
    badge?: string;
}

interface SidebarProps {
    activeItem?: string;
    onItemClick?: (name: string) => void;
}

const menuItems: MenuItem[] = [
    { name: 'Home', icon: Home, href: '#' },
    { name: 'Overview', icon: BarChart2, href: '#', badge: 'Live' },
    { name: 'Analytics', icon: TrendingUp, href: '#' },
    { name: 'Charts', icon: PieChart, href: '#' },
    { name: 'Dataset', icon: Database, href: '#' },
];

export default function Sidebar({ activeItem = 'Home', onItemClick }: SidebarProps) {
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <aside className="w-64 max-md:w-16 h-screen sticky top-0 flex flex-col shrink-0 transition-all duration-300"
            style={{ background: 'var(--sidebar-bg)', borderRight: '1px solid var(--border)' }}>

            {/* ── Brand ── */}
            <div className="h-16 flex items-center gap-3 px-5 shrink-0"
                style={{ borderBottom: '1px solid var(--border)' }}>

                {/* Logo icon */}
                <div className="relative flex items-center justify-center w-8 h-8 rounded-lg shrink-0 overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                        boxShadow: 'var(--glow)',
                    }}>
                    <Zap className="w-4 h-4 text-white" />
                    <span className="absolute inset-0 rounded-lg animate-ping opacity-30"
                        style={{ background: 'var(--accent)' }} />
                </div>

                {/* Brand text */}
                <div className="flex flex-col max-md:hidden">
                    <span className="text-sm font-semibold tracking-wide leading-tight"
                        style={{ color: 'var(--text-h)', fontFamily: 'JetBrains Mono, monospace' }}>
                        NEXUS
                    </span>
                    <span className="text-[10px] tracking-widest uppercase"
                        style={{ color: 'var(--accent)' }}>
                        Data Studio
                    </span>
                </div>
            </div>

            {/* ── Navigation ── */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {/* Section label */}
                <p className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-3 px-3 max-md:hidden"
                    style={{ color: 'var(--text)' }}>
                    Main Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeItem === item.name;
                    const isHovered = hovered === item.name;

                    return (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => { e.preventDefault(); onItemClick?.(item.name); }}
                            onMouseEnter={() => setHovered(item.name)}
                            onMouseLeave={() => setHovered(null)}
                            className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer select-none transition-all duration-200 group max-md:justify-center"
                            style={{
                                background: isActive
                                    ? 'var(--accent-bg)'
                                    : isHovered
                                    ? 'var(--social-bg)'
                                    : 'transparent',
                                border: isActive
                                    ? '1px solid var(--accent-border)'
                                    : '1px solid transparent',
                                color: isActive ? 'var(--accent)' : 'var(--text)',
                            }}
                        >
                            {/* Active left bar */}
                            {isActive && (
                                <span
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full"
                                    style={{ background: 'var(--accent)', boxShadow: '0 0 8px var(--accent)' }}
                                />
                            )}

                            {/* Icon */}
                            <Icon
                                className="w-[18px] h-[18px] shrink-0 transition-transform duration-200 group-hover:scale-110"
                                style={{ color: isActive ? 'var(--accent)' : isHovered ? 'var(--text-h)' : 'var(--text)' }}
                            />

                            {/* Label + badge */}
                            <span className="flex-1 flex items-center justify-between max-md:hidden">
                                <span className="text-sm font-medium transition-colors duration-200"
                                    style={{ color: isActive ? 'var(--accent)' : isHovered ? 'var(--text-h)' : 'var(--text)' }}>
                                    {item.name}
                                </span>

                                {item.badge && (
                                    <span className="text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded-full"
                                        style={{
                                            background: 'var(--accent-bg)',
                                            color: 'var(--accent)',
                                            border: '1px solid var(--accent-border)',
                                        }}>
                                        {item.badge}
                                    </span>
                                )}

                                {isActive && !item.badge && (
                                    <ChevronRight className="w-3.5 h-3.5 opacity-50"
                                        style={{ color: 'var(--accent)' }} />
                                )}
                            </span>
                        </a>
                    );
                })}
            </nav>

            {/* ── Divider ── */}
            <div className="mx-4" style={{ borderTop: '1px solid var(--border)' }} />

            {/* ── Settings & User ── */}
            <div className="px-3 py-4 space-y-1">
                <a
                    href="#"
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group max-md:justify-center"
                    style={{ color: 'var(--text)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'var(--social-bg)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                    <Settings className="w-[18px] h-[18px] shrink-0 transition-transform duration-300 group-hover:rotate-90" style={{ color: 'var(--text)' }} />
                    <span className="text-sm font-medium max-md:hidden" style={{ color: 'var(--text)' }}>Settings</span>
                </a>

                {/* User card */}
                <div className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded-xl max-md:justify-center"
                    style={{ background: 'var(--code-bg)', border: '1px solid var(--border)' }}>
                    {/* Avatar */}
                    <div className="relative w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold"
                        style={{
                            background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
                            color: 'white',
                            boxShadow: '0 0 0 2px var(--accent-border)',
                        }}>
                        U
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                            style={{
                                background: '#22c55e',
                                borderColor: 'var(--sidebar-bg)',
                            }} />
                    </div>

                    <div className="flex flex-col leading-tight max-md:hidden">
                        <span className="text-xs font-semibold" style={{ color: 'var(--text-h)' }}>Operator</span>
                        <span className="text-[10px]" style={{ color: 'var(--accent-2)' }}>● Online</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}