interface ChartTooltipProps {
    active?: boolean;
    label?: string;
    rows: { name: string; value: string; color?: string }[];
}

// Recharts calls custom tooltips with `active`, `label`, and `payload`.
// We normalize that shape into `rows` in each chart before rendering this.
export default function ChartTooltip({ active, label, rows }: ChartTooltipProps) {
    if (!active || rows.length === 0) return null;

    return (
        <div
            className="rounded-lg px-3 py-2 text-xs"
            style={{
                background: 'var(--code-bg)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow-lg)',
                fontFamily: 'JetBrains Mono, monospace',
            }}
        >
            {label && (
                <p className="mb-1 font-semibold" style={{ color: 'var(--text-h)' }}>
                    {label}
                </p>
            )}
            <div className="flex flex-col gap-0.5">
                {rows.map((row) => (
                    <div key={row.name} className="flex items-center gap-2">
                        {row.color && (
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: row.color }} />
                        )}
                        <span style={{ color: 'var(--text)' }}>{row.name}</span>
                        <span className="ml-auto font-medium" style={{ color: 'var(--text-h)' }}>
                            {row.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}