import { useReveal } from '../hooks/useAnimations';

export default function Contact() {
    const [preRef, preVisible] = useReveal();
    const [titleRef, titleVisible] = useReveal();
    const [emailRef, emailVisible] = useReveal();
    const [socialsRef, socialsVisible] = useReveal();

    return (
        <section id="contact" className="contact">
            <div className="contact-bg" />
            <div className="contact-inner">
                <div ref={preRef} className={`contact-pre reveal ${preVisible ? 'visible' : ''}`}>
                    Démarrons quelque chose
                </div>
                <h2 ref={titleRef} className={`contact-title reveal reveal-delay-1 ${titleVisible ? 'visible' : ''}`}>
                    Votre projet<br />
                    <em>mérite</em><br />
                    l&apos;excellence.
                </h2>
                <div ref={emailRef} className={`contact-info reveal reveal-delay-2 ${emailVisible ? 'visible' : ''}`}>
                    <a
                        href="mailto:pascalkpinso@gmail.com"
                        className="contact-email"
                    >
                        pascalkpinso@gmail.com
                    </a>
                    <a
                        href="tel:0165912992"
                        className="contact-phone"
                    >
                        01 65 91 29 92
                    </a>
                </div>
                <div ref={socialsRef} className={`contact-socials reveal reveal-delay-3 ${socialsVisible ? 'visible' : ''}`}>
                    <a href="#">Instagram</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Archinect</a>
                    <a href="#">Dezeen</a>
                </div>
            </div>
        </section>
    );
}
