import Layout from "../components/Layout";

const Complication = () => {
    return (
        <Layout>
            <div className="flex flex-col gap-8 animate-fade-in pb-12">
                <div>
                    <h1 className="text-2xl font-semibold" style={{ color: 'var(--text-h)' }}>
                        Complication
                    </h1>
                    <p className="text-sm" style={{ color: 'var(--text)' }}>
                        Tantangan dan permasalahan ekonomi global
                    </p>
                </div>
                {/* Content for complication goes here */}
                <div className="flex-1 flex items-center justify-center p-12 border border-dashed rounded-xl" style={{ borderColor: 'var(--border)' }}>
                    <p className="text-muted text-sm">Halaman Complication akan diisi konten di sini.</p>
                </div>
            </div>
        </Layout>
    );
};

export default Complication;
