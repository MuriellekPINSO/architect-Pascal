export default function Featured() {
    return (
        <section id="featured" className="featured">
            <img
                src="/assets/image4.png"
                alt="Villa Contemporaine — Projet phare"
                className="featured-bg-image"
            />
            <div className="featured-dark" />
            <div className="featured-content">
                <div className="featured-eyebrow">Projet phare</div>
                <h2 className="featured-title">
                    Villa<br /><em>Contemporaine</em>
                </h2>
                <div className="featured-meta">
                    <div className="meta-item">
                        <label>Lieu</label>
                        <span>Bénin</span>
                    </div>
                    <div className="meta-item">
                        <label>Type</label>
                        <span>Résidentiel</span>
                    </div>
                    <div className="meta-item">
                        <label>Programme</label>
                        <span>Villa privée</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
