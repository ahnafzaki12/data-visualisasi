import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { gniPerCapitaData } from '../data/economicData';
import ChartTooltip from './ChartTooltip';

const formatUsd = (value: number) =>
    value >= 1000 ? `${Math.round(value / 1000)}K` : `${value}`;

export default function GNIBarChart() {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={gniPerCapitaData}
                layout="vertical"
                margin={{ top: 0, right: 16, bottom: 0, left: 0 }}
                barCategoryGap={6}
            >
                <defs>
                    <linearGradient id="gniBarGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="var(--accent-2)" />
                        <stop offset="100%" stopColor="var(--accent)" />
                    </linearGradient>
                </defs>

                <CartesianGrid stroke="var(--border)" horizontal={false} />

                <XAxis
                    type="number"
                    tickFormatter={formatUsd}
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                />
                <YAxis
                    type="category"
                    dataKey="country"
                    width={132}
                    interval={0}
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                />

                <Tooltip
                    cursor={{ fill: 'var(--social-bg)' }}
                    content={({ active, payload, label }) => (
                        <ChartTooltip
                            active={active}
                            label={label as string}
                            rows={
                                payload?.length
                                    ? [{ name: 'GNI per kapita', value: `$${payload[0].value?.toLocaleString()}`, color: 'var(--accent)' }]
                                    : []
                            }
                        />
                    )}
                />

                <Bar dataKey="gni" fill="url(#gniBarGradient)" radius={[0, 6, 6, 0]} maxBarSize={18} />
            </BarChart>
        </ResponsiveContainer>
    );
}
