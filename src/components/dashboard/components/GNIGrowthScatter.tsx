import { CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts';
import { scatterData } from '../data/economicData';
import ChartTooltip from './ChartTooltip';

const formatGni = (value: number) => (value >= 1000 ? `${Math.round(value / 1000)}K` : `${value}`);

export default function GNIGrowthScatter() {
    const regular = scatterData.filter((d) => !d.highlight);
    const highlighted = scatterData.filter((d) => d.highlight);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" />

                <XAxis
                    type="number"
                    dataKey="gni"
                    name="Avg. Per-capita GNI"
                    tickFormatter={formatGni}
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                />
                <YAxis
                    type="number"
                    dataKey="growth"
                    name="GDP Growth %"
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                    width={36}
                />
                <ZAxis type="number" dataKey="population" range={[40, 900]} name="Population" />

                <Tooltip
                    cursor={{ stroke: 'var(--border)', strokeDasharray: '3 3' }}
                    content={({ active, payload }) => {
                        const point = payload?.[0]?.payload as (typeof scatterData)[number] | undefined;
                        return (
                            <ChartTooltip
                                active={active}
                                label={point?.country}
                                rows={
                                    point
                                        ? [
                                            { name: 'GNI/kapita', value: `$${point.gni.toLocaleString()}` },
                                            { name: 'Pertumbuhan GDP', value: `${point.growth}%` },
                                            { name: 'Populasi', value: `${point.population}M` },
                                        ]
                                        : []
                                }
                            />
                        );
                    }}
                />

                <Scatter data={regular} fill="var(--accent)" fillOpacity={0.35} />
                <Scatter data={highlighted} fill="var(--accent-2)" fillOpacity={0.85} />
            </ScatterChart>
        </ResponsiveContainer>
    );
}