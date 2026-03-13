import { useEffect, useRef, useState } from 'react';

export default function Hero() {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const [videoLoaded, setVideoLoaded] = useState(false);
    const [progress, setProgress] = useState(0);
    const [videoDuration, setVideoDuration] = useState(0);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Ensure video is ready to be controlled by scroll
        video.pause();

        const handleLoadedMetadata = () => {
            setVideoDuration(video.duration);
            video.currentTime = 0;
        };

        // Some browsers need this event
        const handleCanPlay = () => {
            if (video.duration && !videoDuration) {
                setVideoDuration(video.duration);
            }
        };

        const handleCanPlayThrough = () => {
            setVideoLoaded(true);
        };

        video.addEventListener('loadedmetadata', handleLoadedMetadata);
        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('canplaythrough', handleCanPlayThrough);

        // If metadata is already loaded
        if (video.readyState >= 1) {
            setVideoDuration(video.duration);
        }
        if (video.readyState >= 4) {
            setVideoLoaded(true);
        }

        return () => {
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
            video.removeEventListener('canplay', handleCanPlay);
            video.removeEventListener('canplaythrough', handleCanPlayThrough);
        };
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        const video = videoRef.current;
        if (!section || !video || !videoDuration) return;

        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const rect = section.getBoundingClientRect();
                    const sectionHeight = section.offsetHeight;
                    const viewportHeight = window.innerHeight;

                    // Calculate scroll progress through the section
                    // Start: when the top of the section is at the top of the viewport
                    // End: when the bottom of the section minus viewport height
                    const scrollableDistance = sectionHeight - viewportHeight;
                    const scrolled = -rect.top;

                    const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
                    setProgress(rawProgress);

                    // Map scroll progress to video time
                    const targetTime = rawProgress * videoDuration;

                    // Smoothly set video time
                    if (Math.abs(video.currentTime - targetTime) > 0.01) {
                        video.currentTime = targetTime;
                    }

                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // Initial call

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, [videoDuration]);

    // Calculate text opacity based on progress
    const titleOpacity = progress < 0.15 ? 1 : Math.max(0, 1 - (progress - 0.15) / 0.15);
    const titleScale = 1 - progress * 0.15;
    const enterTextOpacity = progress > 0.4 && progress < 0.75
        ? Math.min(1, (progress - 0.4) / 0.1) * Math.min(1, (0.75 - progress) / 0.1)
        : 0;
    const finalTextOpacity = progress > 0.8 ? Math.min(1, (progress - 0.8) / 0.15) : 0;

    return (
        <section id="hero" className="hero-scroll-section" ref={sectionRef}>
            <div className="hero-sticky">
                {!videoLoaded && (
                    <div className="hero-loading">
                        <div className="hero-loading-spinner" />
                        <span>Chargement...</span>
                    </div>
                )}
                <video
                    className={`hero-video ${videoLoaded ? 'loaded' : ''}`}
                    ref={videoRef}
                    muted
                    playsInline
                    preload="auto"
                    src="/assets/hero.mp4"
                />
                <div className="hero-overlay" style={{
                    background: `linear-gradient(to bottom, 
                        rgba(8,8,8,${0.4 - progress * 0.2}) 0%, 
                        rgba(8,8,8,${0.8 - progress * 0.4}) 100%)`
                }} />

                {/* Progress bar */}
                <div className="hero-progress-bar">
                    <div className="hero-progress-fill" style={{ height: `${progress * 100}%` }} />
                </div>

                {/* Opening title - fades out as you scroll */}
                <div className="hero-content-layer" style={{
                    opacity: titleOpacity,
                    transform: `scale(${titleScale})`,
                    pointerEvents: titleOpacity < 0.1 ? 'none' : 'auto'
                }}>
                    <div className="hero-tag">Architecte</div>
                    <h1 className="hero-title">
                        <span className="line1">KPINSO</span>
                        <span className="line2">Pascal</span>
                    </h1>
                    <div className="hero-bottom">
                        <p className="hero-desc">
                            Concevoir des espaces qui transcendent le temps. Une architecture qui dialogue
                            avec la lumière, la matière et l&apos;âme humaine.
                        </p>
                        <div className="hero-scroll-indicator">
                            <div className="scroll-line" />
                            Défiler
                        </div>
                    </div>
                </div>

                {/* Mid-scroll text - "entering" */}
                <div className="hero-enter-text" style={{
                    opacity: enterTextOpacity,
                    transform: `translateY(${(1 - enterTextOpacity) * 30}px)`
                }}>
                    <span className="enter-label">Entrez dans</span>
                    <span className="enter-title">La Vision</span>
                </div>

                {/* Final text - arrives at the end */}
                <div className="hero-final-text" style={{
                    opacity: finalTextOpacity,
                    transform: `translateY(${(1 - finalTextOpacity) * 40}px)`
                }}>
                    <span className="final-label">Bienvenue</span>
                    <span className="final-title">Découvrez nos réalisations</span>
                    <div className="final-arrow">↓</div>
                </div>

                {/* Scroll progress percentage */}
                <div className="hero-scroll-pct" style={{ opacity: progress > 0.02 ? 0.4 : 0 }}>
                    {Math.round(progress * 100)}%
                </div>
            </div>
        </section>
    );
}
