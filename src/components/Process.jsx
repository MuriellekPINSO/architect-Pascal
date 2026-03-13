import { useReveal } from '../hooks/useAnimations';

const steps = [
    {
        num: '01',
        title: 'Écoute & Analyse',
        text: "Chaque projet débute par une immersion profonde dans le site, son histoire, ses contraintes et la vision du client. Nous posons les questions que personne d'autre ne pose.",
    },
    {
        num: '02',
        title: 'Concept & Vision',
        text: "De l'esquisse à la maquette, nous explorons toutes les directions possibles. La forme suit l'usage, jamais l'inverse. Un concept fort, jamais dogmatique.",
    },
    {
        num: '03',
        title: 'Développement',
        text: "Plans, coupes, détails de construction — chaque millimètre est pensé en collaboration étroite avec ingénieurs, paysagistes et artisans.",
    },
    {
        num: '04',
        title: 'Chantier & Réalisation',
        text: "Présents à chaque phase du chantier, nous veillons à ce que l'intention originelle soit respectée jusqu'à la remise des clés.",
    },
    {
        num: '05',
        title: 'Héritage',
        text: "Un bâtiment livré n'est pas terminé. Nous accompagnons nos clients dans la durée, car l'architecture est un bien vivant qui évolue avec ses habitants.",
    },
];

export default function Process() {
    const [headerRef, headerVisible] = useReveal();

    return (
        <section id="process" className="process">
            <div ref={headerRef} className={`section-header reveal ${headerVisible ? 'visible' : ''}`}>
                <div className="section-label">Méthode de travail</div>
                <h2 className="section-title">Process</h2>
            </div>
            <div className="process-scroll-wrap">
                <div className="process-track">
                    {steps.map((step) => (
                        <div key={step.num} className="process-step">
                            <div className="step-num">{step.num}</div>
                            <div className="step-title">{step.title}</div>
                            <p className="step-text">{step.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
