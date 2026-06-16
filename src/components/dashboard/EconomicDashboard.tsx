import { Activity, BarChart2, Globe, TrendingUp } from 'lucide-react';
import ChartCard from './components/ChartCard';
import GNIBarChart from './components/GNIBarChart';
import WorldGDPMap from './components/WorldGDPMap';
import GDPTrendChart from './components/GDPTrendChart';
import GNIGrowthScatter from './components/GNIGrowthScatter';

export default function EconomicDashboard() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <ChartCard
                icon={BarChart2}
                eyebrow="dataset/gni_percapita.csv"
                title="Kesenjangan GNI per Kapita Antarnegara Masih Sangat Lebar"
            >
                <div className="h-80">
                    <GNIBarChart />
                </div>
            </ChartCard>

            <ChartCard
                icon={Globe}
                eyebrow="dataset/gdp_by_country.csv"
                title="Distribusi GDP Dunia Terkonsentrasi di Belahan Bumi Utara"
                badge="Top 5"
            >
                <div className="h-80">
                    <WorldGDPMap />
                </div>
            </ChartCard>

            <ChartCard
                icon={TrendingUp}
                eyebrow="dataset/gdp_timeseries.csv"
                title="Tren GDP Global Terus Naik, Didorong Negara Maju & Tiongkok"
            >
                <div className="h-80">
                    <GDPTrendChart />
                </div>
            </ChartCard>

            <ChartCard
                icon={Activity}
                eyebrow="dataset/gni_growth_corr.csv"
                title="Tidak Semua Negara Kaya Tumbuh Cepat — Hubungan GNI & Pertumbuhan Tidak Linear"
            >
                <div className="h-80">
                    <GNIGrowthScatter />
                </div>
            </ChartCard>
        </div>
    );
}