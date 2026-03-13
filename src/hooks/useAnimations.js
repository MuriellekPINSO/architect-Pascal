import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Custom hook for reveal-on-scroll using IntersectionObserver.
 * Returns a ref to attach to the element.
 */
export function useReveal(threshold = 0.15) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return [ref, visible];
}

/**
 * Custom hook for the custom cursor with smooth trailing ring.
 */
export function useCursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        let mx = 0, my = 0, rx = 0, ry = 0;
        let animId;

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
            if (dotRef.current) {
                dotRef.current.style.left = mx + 'px';
                dotRef.current.style.top = my + 'px';
            }
        };

        const loop = () => {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            if (ringRef.current) {
                ringRef.current.style.left = rx + 'px';
                ringRef.current.style.top = ry + 'px';
            }
            animId = requestAnimationFrame(loop);
        };

        document.addEventListener('mousemove', onMove);
        animId = requestAnimationFrame(loop);

        return () => {
            document.removeEventListener('mousemove', onMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return { dotRef, ringRef };
}

/**
 * Custom hook for animated number counting.
 */
export function useCountUp(target, duration = 1600, shouldStart = false) {
    const [count, setCount] = useState(0);
    const hasStarted = useRef(false);

    useEffect(() => {
        if (!shouldStart || hasStarted.current) return;
        hasStarted.current = true;

        const start = performance.now();
        const step = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
            setCount(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [shouldStart, target, duration]);

    return count;
}

/**
 * Custom hook for parallax scroll effect.
 */
export function useParallax(factor = 0.22) {
    const ref = useRef(null);

    useEffect(() => {
        const onScroll = () => {
            if (ref.current) {
                const y = window.scrollY;
                ref.current.style.transform = `translateY(${y * factor}px)`;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [factor]);

    return ref;
}

/**
 * Custom hook for a generic IntersectionObserver callback.
 */
export function useInView(callback, options = { threshold: 0.15 }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                callback();
                observer.unobserve(el);
            }
        }, options);

        observer.observe(el);
        return () => observer.disconnect();
    }, [callback, options]);

    return ref;
}
