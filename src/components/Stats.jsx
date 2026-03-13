import { useRef, useState, useEffect } from 'react';
import { useCountUp, useReveal } from '../hooks/useAnimations';

const statsData = [
    { id: 'c1', target: 10, suffix: '+', label: 'Projets Réalisés', duration: 1800 },
    { id: 'c2', target: 2, suffix: '', label: 'Pays', duration: 1500 },
    { id: 'c4', target: 3, suffix: '', label: "Années d'Expérience", duration: 1400 },
];

function StatItem({ data, shouldCount, delayClass }) {
    const [ref, visible] = useReveal();
    const count = useCountUp(data.target, data.duration, shouldCount);

    return (
        <div ref={ref} className={`stat-item reveal ${visible ? 'visible' : ''} ${delayClass}`}>
            <div className="stat-number">
                <span>{count}</span>
                {data.suffix && <span className="accent">{data.suffix}</span>}
            </div>
            <div className="stat-label">{data.label}</div>
        </div>
    );
}

export default function Stats() {
    const sectionRef = useRef(null);
    const [startCounting, setStartCounting] = useState(false);

    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setStartCounting(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const delays = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

    return (
        <section id="stats" className="stats" ref={sectionRef}>
            {statsData.map((stat, i) => (
                <StatItem
                    key={stat.id}
                    data={stat}
                    shouldCount={startCounting}
                    delayClass={delays[i]}
                />
            ))}
        </section>
    );
}
