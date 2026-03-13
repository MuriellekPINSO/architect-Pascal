import { useState } from 'react';
import { useReveal } from '../hooks/useAnimations';

const worksData = [
    {
        category: 'Commercial',
        name: 'Immeuble de Bureaux',
        location: 'Bénin',
        images: ['/assets/image1.png', '/assets/bureau.png'],
        labels: ['Façade extérieure', 'Aménagement intérieur'],
    },
    {
        category: 'Résidentiel',
        name: 'Villa Moderne',
        location: 'Bénin',
        images: ['/assets/image2.png', '/assets/derriere.png'],
        labels: ['Vue de face', 'Vue arrière'],
    },
    {
        category: 'Rénovation',
        name: 'Rénovation Clôture',
        location: 'Quartier JAK — Bénin',
        images: ['/assets/image3.png'],
        labels: ['Perspective'],
    },
    {
        category: 'Résidentiel',
        name: 'Villa Contemporaine',
        location: 'Bénin',
        images: ['/assets/image4.png'],
        labels: ['Vue extérieure'],
    },
];

function WorkItem({ work, index }) {
    const [ref, visible] = useReveal();
    const [currentImg, setCurrentImg] = useState(0);
    const delays = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];
    const hasMultiple = work.images.length > 1;

    return (
        <div ref={ref} className={`work-item reveal ${visible ? 'visible' : ''} ${delays[index]}`} id={`work-item-${index}`}>
            <img
                src={work.images[currentImg]}
                alt={`${work.name} — ${work.labels[currentImg]}`}
                className="work-image"
                loading="lazy"
            />
            <div className="work-overlay">
                <div className="work-cat">{work.category}</div>
                <div className="work-name">{work.name}</div>
                <div className="work-year">{work.location}</div>
                {hasMultiple && (
                    <div className="work-views">
                        {work.labels.map((label, i) => (
                            <button
                                key={i}
                                className={`work-view-btn ${i === currentImg ? 'active' : ''}`}
                                onClick={(e) => { e.stopPropagation(); setCurrentImg(i); }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <div className="work-arrow">↗</div>
        </div>
    );
}

export default function Works() {
    const [headerRef, headerVisible] = useReveal();

    return (
        <section id="works" className="works">
            <div ref={headerRef} className={`section-header reveal ${headerVisible ? 'visible' : ''}`}>
                <div className="section-label">Réalisations sélectionnées</div>
                <h2 className="section-title">Projets</h2>
            </div>
            <div className="works-grid">
                {worksData.map((work, i) => (
                    <WorkItem key={i} work={work} index={i} />
                ))}
            </div>
        </section>
    );
}
