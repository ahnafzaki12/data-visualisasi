// ─── Dummy data modeled after the Tableau "Global Economic Overview" dashboard ───
// Figures are illustrative/representative, not official statistics.

export interface GniEntry {
    country: string;
    gni: number; // per-capita GNI, current US$
}

export const gniPerCapitaData: GniEntry[] = [
    { country: 'Monaco', gni: 234317 },
    { country: 'Liechtenstein', gni: 196830 },
    { country: 'Bermuda', gni: 114040 },
    { country: 'Luxembourg', gni: 93910 },
    { country: 'Norway', gni: 89640 },
    { country: 'Switzerland', gni: 89010 },
    { country: 'Denmark', gni: 71190 },
    { country: 'United States', gni: 70930 },
    { country: 'Iceland', gni: 70350 },
    { country: 'Qatar', gni: 66180 },
    { country: 'Sweden', gni: 63850 },
    { country: 'Cayman Islands', gni: 62300 },
    { country: 'Netherlands', gni: 57680 },
    { country: 'San Marino', gni: 45630 },
    { country: 'United Arab Emirates', gni: 43470 },
];

export interface GdpTrendPoint {
    year: number;
    'United States': number;
    China: number;
    Japan: number;
    Germany: number;
    Indonesia: number;
}

// Gross domestic product, trillions of current US$
export const gdpTrendData: GdpTrendPoint[] = [
    { year: 1970, 'United States': 1.07, China: 0.09, Japan: 0.21, Germany: 0.22, Indonesia: 0.01 },
    { year: 1975, 'United States': 1.69, China: 0.16, Japan: 0.52, Germany: 0.48, Indonesia: 0.03 },
    { year: 1980, 'United States': 2.86, China: 0.31, Japan: 1.13, Germany: 0.95, Indonesia: 0.09 },
    { year: 1985, 'United States': 4.34, China: 0.31, Japan: 1.43, Germany: 0.72, Indonesia: 0.10 },
    { year: 1990, 'United States': 5.96, China: 0.36, Japan: 3.19, Germany: 1.77, Indonesia: 0.11 },
    { year: 1995, 'United States': 7.64, China: 0.73, Japan: 5.45, Germany: 2.59, Indonesia: 0.20 },
    { year: 2000, 'United States': 10.25, China: 1.21, Japan: 4.97, Germany: 1.95, Indonesia: 0.17 },
    { year: 2005, 'United States': 13.04, China: 2.29, Japan: 4.83, Germany: 2.86, Indonesia: 0.29 },
    { year: 2010, 'United States': 14.99, China: 6.09, Japan: 5.70, Germany: 3.40, Indonesia: 0.76 },
    { year: 2015, 'United States': 18.21, China: 11.06, Japan: 4.39, Germany: 3.36, Indonesia: 0.86 },
    { year: 2020, 'United States': 20.89, China: 14.69, Japan: 5.04, Germany: 3.89, Indonesia: 1.06 },
    { year: 2022, 'United States': 25.46, China: 17.96, Japan: 4.23, Germany: 4.08, Indonesia: 1.32 },
];

export const gdpTrendSeries = [
    { key: 'United States', color: 'var(--accent-2)' },
    { key: 'China', color: 'var(--accent)' },
    { key: 'Japan', color: '#5eead4' },
    { key: 'Germany', color: '#fbbf24' },
    { key: 'Indonesia', color: '#fb7185' },
] as const;

export interface ScatterEntry {
    country: string;
    gni: number; // avg. per-capita GNI
    growth: number; // GDP growth, %
    population: number; // millions
    highlight?: boolean;
}

export const scatterData: ScatterEntry[] = [
    { country: 'Burundi', gni: 270, growth: -26, population: 12 },
    { country: 'Sudan', gni: 600, growth: -25, population: 46 },
    { country: 'Ethiopia', gni: 890, growth: 47, population: 123 },
    { country: 'Rwanda', gni: 820, growth: 35, population: 13 },
    { country: 'India', gni: 2380, growth: 18, population: 1417, highlight: true },
    { country: 'Indonesia', gni: 4580, growth: 11, population: 277, highlight: true },
    { country: 'Vietnam', gni: 4010, growth: 14, population: 98 },
    { country: 'Bangladesh', gni: 2680, growth: 23, population: 171 },
    { country: 'Nigeria', gni: 2080, growth: 9, population: 223 },
    { country: 'Kenya', gni: 2090, growth: 12, population: 55 },
    { country: 'Philippines', gni: 3700, growth: 16, population: 117 },
    { country: 'Egypt', gni: 3700, growth: 13, population: 112 },
    { country: 'Pakistan', gni: 1590, growth: 6, population: 240 },
    { country: 'China', gni: 12850, growth: 14, population: 1412, highlight: true },
    { country: 'Brazil', gni: 8920, growth: 8, population: 216 },
    { country: 'Mexico', gni: 11090, growth: 7, population: 128 },
    { country: 'Turkiye', gni: 10670, growth: 19, population: 85 },
    { country: 'South Africa', gni: 6780, growth: 5, population: 60 },
    { country: 'Thailand', gni: 7230, growth: 4, population: 71 },
    { country: 'Malaysia', gni: 11780, growth: 8, population: 33 },
    { country: 'Argentina', gni: 9960, growth: -1, population: 46 },
    { country: 'Poland', gni: 18350, growth: 17, population: 38 },
    { country: 'Russia', gni: 13680, growth: -2, population: 144 },
    { country: 'Saudi Arabia', gni: 26680, growth: 8, population: 36 },
    { country: 'South Korea', gni: 35990, growth: 6, population: 52 },
    { country: 'Spain', gni: 31680, growth: 5, population: 47 },
    { country: 'Italy', gni: 36210, growth: 4, population: 59 },
    { country: 'Japan', gni: 39290, growth: 1, population: 125, highlight: true },
    { country: 'France', gni: 44690, growth: 7, population: 68 },
    { country: 'United Kingdom', gni: 47670, growth: 5, population: 67 },
    { country: 'Germany', gni: 53390, growth: 2, population: 84, highlight: true },
    { country: 'Canada', gni: 53760, growth: 4, population: 39 },
    { country: 'United States', gni: 76770, growth: 6, population: 333, highlight: true },
    { country: 'Singapore', gni: 79430, growth: 8, population: 6 },
    { country: 'Qatar', gni: 66180, growth: 5, population: 3 },
    { country: 'Switzerland', gni: 89010, growth: 2, population: 9 },
    { country: 'Norway', gni: 89640, growth: 3, population: 5 },
    { country: 'Luxembourg', gni: 93910, growth: 1, population: 0.6 },
    { country: 'Liechtenstein', gni: 196830, growth: 25, population: 0.04 },
    { country: 'Monaco', gni: 234317, growth: 15, population: 0.04 },
];

export interface MapCountry {
    name: string; // must match the world-atlas / Natural Earth feature name
    gdp: number; // trillions, current US$
    population: number; // millions
}

export const topEconomies: MapCountry[] = [
    { name: 'United States of America', gdp: 25.46, population: 333 },
    { name: 'China', gdp: 17.96, population: 1412 },
    { name: 'Japan', gdp: 4.23, population: 125 },
    { name: 'Germany', gdp: 4.08, population: 84 },
    { name: 'Indonesia', gdp: 1.32, population: 277 },
];