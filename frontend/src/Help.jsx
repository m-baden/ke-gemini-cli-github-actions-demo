export default function Help() {
    return (
        <div className="help-container">
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', margin: '0 0 1rem 0' }}>Mission Control Support</h1>
                <p style={{ color: '#aaa', fontSize: '1.2rem' }}>Guidance for your galactic explorations.</p>
            </header>

            <section style={{ marginBottom: '3rem' }}>
                <h2 style={{ color: 'var(--accent-color)' }}>Frequently Asked Questions</h2>
                <div className="card" style={{ marginBottom: '1rem', cursor: 'default' }}>
                    <h3>How do I log a discovery?</h3>
                    <p>Click the "Log Discovery" button in the top right corner. Fill out the celestial body's name, type, and description.</p>
                </div>
                <div className="card" style={{ marginBottom: '1rem', cursor: 'default' }}>
                    <h3>What types of bodies can I catalog?</h3>
                    <p>Currently, our sensors support Planets, Stars, Nebulas, and Galaxies.</p>
                </div>
            </section>

            <section>
                <h2 style={{ color: 'var(--accent-color)' }}>Contact High Command</h2>
                <p>If you encounter anomalies in the system, please transmit a subspace message to <a href="#" style={{ color: 'var(--accent-color)' }}>support@nebula-explorer.cosmos</a>.</p>
            </section>
        </div>
    )
}
