import { useEffect, useRef } from 'react';
import { useReveal } from '../hooks/useAnimations';
import { drawAbout } from '../utils/canvasRenderers';

export default function About() {
    const canvasRef = useRef(null);
    const [labelRef, labelVisible] = useReveal();
    const [headingRef, headingVisible] = useReveal();
    const [text1Ref, text1Visible] = useReveal();
    const [text2Ref, text2Visible] = useReveal();
    const [ctaRef, ctaVisible] = useReveal();
    const [imgRef, imgVisible] = useReveal();

    useEffect(() => {
        if (canvasRef.current) {
            drawAbout(canvasRef.current);
        }
    }, []);

    return (
        <section id="about" className="about">
            <div className="about-bg-text">KPINSO</div>
            <div className="about-content">
                <div ref={labelRef} className={`section-label reveal ${labelVisible ? 'visible' : ''}`}>
                    À propos
                </div>
                <h2 ref={headingRef} className={`about-heading reveal reveal-delay-1 ${headingVisible ? 'visible' : ''}`}>
                    Bâtir des espaces<br />
                    <em>qui respirent,</em><br />
                    qui durent.
                </h2>
                <p ref={text1Ref} className={`about-text reveal reveal-delay-2 ${text1Visible ? 'visible' : ''}`}>
                    Diplômé en Licence de l&apos;ENSTP d&apos;Abomey-Calavi, Pascal Kpinso
                    fonde son atelier avec une conviction : l&apos;architecture doit être
                    ressentie avant d&apos;être vue. Entre structure brute et raffinement des détails,
                    chaque projet est une conversation entre le lieu, la lumière et ceux qui
                    l&apos;habiteront.
                </p>
                <p ref={text2Ref} className={`about-text reveal reveal-delay-3 ${text2Visible ? 'visible' : ''}`}>
                    Spécialisé dans la conception de plans architecturaux, le studio accompagne
                    chaque client dans la réalisation de son projet — de l&apos;esquisse initiale
                    aux plans détaillés. Résidentiel, commercial ou rénovation, chaque espace
                    est pensé avec précision et créativité.
                </p>
                <a ref={ctaRef} href="#contact" className={`about-cta reveal reveal-delay-4 ${ctaVisible ? 'visible' : ''}`}>
                    Travailler ensemble
                </a>
            </div>
            <div ref={imgRef} className={`about-image-wrap reveal reveal-delay-2 ${imgVisible ? 'visible' : ''}`}>
                <div className="about-image-frame">
                    <canvas ref={canvasRef} className="about-canvas" />
                    <div className="about-img-tag">
                        <strong>100%</strong>
                        <span>Satisfaction client</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
