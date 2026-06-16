import Layout from "../components/Layout";
import EconomicDashboard from "../components/dashboard/EconomicDashboard";

const Home = () => {
    return (
        <Layout>
            <div className="flex flex-col gap-8 animate-fade-in pb-12">
                <div>
                    <h1 className="text-2xl font-semibold" style={{ color: 'var(--text-h)' }}>
                        Potret Ekonomi Global 1970–2021
                    </h1>
                    <p className="text-sm" style={{ color: 'var(--text)' }}>
                        Pertumbuhan PDB dan Distribusi Kekayaan Antarnegara
                    </p>
                </div>
                <EconomicDashboard />
            </div>
        </Layout>
    );
};

export default Home;