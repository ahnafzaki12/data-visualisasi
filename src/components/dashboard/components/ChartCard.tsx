import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface ChartCardProps {
    icon: LucideIcon;
    eyebrow: string; // e.g. "dataset/gni_percapita.csv"
    title: string;
    badge?: string;
    children: ReactNode;
}

export default function ChartCard({ icon: Icon, eyebrow, title, badge, children }: ChartCardProps) {
    return (
        <div
            className="group relative flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
            style={{
                background: 'var(--sidebar-bg)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
            }}
        >
            {/* Top accent line, revealed on hover */}
            <span
                className="absolute top-0 left-5 right-5 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
            />

            <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-start gap-3 min-w-0">
                    <div
                        className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
                        style={{ background: 'var(--accent-bg)', border: '1px solid var(--accent-border)' }}
                    >
                        <Icon className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    </div>
                    <div className="min-w-0">
                        <span
                            className="block text-[10px] tracking-widest uppercase truncate"
                            style={{ color: 'var(--accent-2)', fontFamily: 'JetBrains Mono, monospace' }}
                        >
                            {eyebrow}
                        </span>
                        <h3 className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-h)' }}>
                            {title}
                        </h3>
                    </div>
                </div>

                {badge && (
                    <span
                        className="shrink-0 flex items-center gap-1.5 text-[9px] font-bold tracking-wider px-2 py-1 rounded-full"
                        style={{ background: 'var(--accent-bg)', color: 'var(--accent)', border: '1px solid var(--accent-border)' }}
                    >
                        <span className="relative flex w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }}>
                            <span className="absolute inset-0 rounded-full animate-ping" style={{ background: 'var(--accent)', opacity: 0.6 }} />
                        </span>
                        {badge}
                    </span>
                )}
            </div>

            <div className="flex-1 min-h-0">{children}</div>
        </div>
    );
}