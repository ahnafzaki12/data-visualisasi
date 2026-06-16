import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { gdpTrendData, gdpTrendSeries } from '../data/economicData';
import ChartTooltip from './ChartTooltip';

const formatTrillion = (value: number) => `${value}T`;

export default function GDPTrendChart() {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={gdpTrendData} margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" vertical={false} />

                <XAxis
                    dataKey="year"
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                />
                <YAxis
                    tickFormatter={formatTrillion}
                    tick={{ fill: 'var(--text)', fontSize: 11 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                    width={36}
                />

                <Tooltip
                    cursor={{ stroke: 'var(--border)' }}
                    content={({ active, payload, label }) => (
                        <ChartTooltip
                            active={active}
                            label={label ? `Tahun ${label}` : undefined}
                            rows={
                                payload?.map((entry) => ({
                                    name: entry.name as string,
                                    value: `$${Number(entry.value).toFixed(2)}T`,
                                    color: entry.color,
                                })) ?? []
                            }
                        />
                    )}
                />

                <Legend
                    wrapperStyle={{ fontSize: 11, color: 'var(--text)' }}
                    iconType="circle"
                    iconSize={8}
                />

                {gdpTrendSeries.map((series) => (
                    <Line
                        key={series.key}
                        type="monotone"
                        dataKey={series.key}
                        stroke={series.color}
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4 }}
                    />
                ))}
            </LineChart>
        </ResponsiveContainer>
    );
}