import { useEffect, useState } from 'react';
import { ComposableMap, Geographies, Geography } from 'react-simple-maps';
import { topEconomies } from '../data/economicData';

// Lightweight world topology, fetched once and cached in state.
// Swap for a self-hosted copy if you'd rather not depend on a CDN at runtime.
const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const economyByName = new Map(topEconomies.map((c) => [c.name, c]));
const maxGdp = Math.max(...topEconomies.map((c) => c.gdp));

export default function WorldGDPMap() {
    // react-simple-maps' `geography` prop accepts a raw TopoJSON/GeoJSON object;
    // `any` is used here deliberately since the upstream types don't pin this down.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [geoData, setGeoData] = useState<any>(null);
    const [hovered, setHovered] = useState<{ name: string; gdp: number; population: number; x: number; y: number } | null>(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let cancelled = false;
        fetch(GEO_URL)
            .then((res) => res.json())
            .then((data) => {
                if (!cancelled) setGeoData(data);
            })
            .catch(() => {
                if (!cancelled) setFailed(true);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    if (failed) {
        return (
            <div className="flex items-center justify-center h-full text-xs" style={{ color: 'var(--text)' }}>
                Peta tidak dapat dimuat. Periksa koneksi internet.
            </div>
        );
    }

    return (
        <div className="relative h-full w-full">
            <ComposableMap projectionConfig={{ scale: 118 }} style={{ width: '100%', height: '100%' }}>
                {geoData && (
                    <Geographies geography={geoData}>
                        {({ geographies }) =>
                            geographies.map((geo) => {
                                const match = economyByName.get(geo.properties.name);
                                const opacity = match ? 0.35 + 0.65 * (match.gdp / maxGdp) : 0.25;

                                return (
                                    <Geography
                                        key={geo.rsmKey}
                                        geography={geo}
                                        onMouseEnter={(evt) => {
                                            if (!match) return;
                                            setHovered({
                                                name: geo.properties.name,
                                                gdp: match.gdp,
                                                population: match.population,
                                                x: evt.clientX,
                                                y: evt.clientY,
                                            });
                                        }}
                                        onMouseMove={(evt) =>
                                            setHovered((prev) => (prev ? { ...prev, x: evt.clientX, y: evt.clientY } : prev))
                                        }
                                        onMouseLeave={() => setHovered(null)}
                                        style={{
                                            default: {
                                                fill: match ? 'var(--accent)' : 'var(--border)',
                                                fillOpacity: opacity,
                                                stroke: 'var(--bg)',
                                                strokeWidth: 0.5,
                                                outline: 'none',
                                            },
                                            hover: {
                                                fill: match ? 'var(--accent-2)' : 'var(--border)',
                                                fillOpacity: match ? 1 : opacity,
                                                stroke: 'var(--bg)',
                                                strokeWidth: 0.5,
                                                outline: 'none',
                                                cursor: match ? 'pointer' : 'default',
                                            },
                                            pressed: { outline: 'none' },
                                        }}
                                    />
                                );
                            })
                        }
                    </Geographies>
                )}
            </ComposableMap>

            {hovered && (
                <div
                    className="fixed z-50 rounded-lg px-3 py-2 text-xs pointer-events-none"
                    style={{
                        left: hovered.x + 12,
                        top: hovered.y + 12,
                        background: 'var(--code-bg)',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-lg)',
                        fontFamily: 'JetBrains Mono, monospace',
                    }}
                >
                    <p className="font-semibold mb-1" style={{ color: 'var(--text-h)' }}>
                        {hovered.name}
                    </p>
                    <p style={{ color: 'var(--text)' }}>GDP: ${hovered.gdp.toFixed(2)}T</p>
                    <p style={{ color: 'var(--text)' }}>Populasi: {hovered.population}M</p>
                </div>
            )}

            {/* Legend */}
            <div className="absolute bottom-2 left-2 flex items-center gap-2 text-[10px]" style={{ color: 'var(--text)' }}>
                <span className="w-2.5 h-2.5 rounded-sm" style={{ background: 'var(--accent)', opacity: 0.4 }} />
                <span>GDP rendah</span>
                <span className="w-2.5 h-2.5 rounded-sm ml-2" style={{ background: 'var(--accent)' }} />
                <span>GDP tinggi</span>
            </div>
        </div>
    );
}