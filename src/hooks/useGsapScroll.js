import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Hook for scroll-triggered reveal animation
 * @param {Object} options - Animation options
 * @returns {React.RefObject} - Ref to attach to the element
 */
export const useScrollReveal = (options = {}) => {
    const ref = useRef(null);

    const {
        y = 30,
        x = 0,
        opacity = 0,
        duration = 0.8,
        delay = 0,
        ease = 'power2.out',
        start = 'top 85%',
        once = true
    } = options;

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        gsap.set(element, { opacity, y, x });

        const animation = gsap.to(element, {
            opacity: 1,
            y: 0,
            x: 0,
            duration,
            delay,
            ease,
            scrollTrigger: {
                trigger: element,
                start,
                toggleActions: once ? 'play none none none' : 'play none none reverse'
            }
        });

        return () => {
            animation.kill();
            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === element) t.kill();
            });
        };
    }, [y, x, opacity, duration, delay, ease, start, once]);

    return ref;
};

/**
 * Hook for staggered reveal animation on children
 * @param {string} childSelector - CSS selector for children
 * @param {Object} options - Animation options
 * @returns {React.RefObject} - Ref to attach to the container
 */
export const useStaggerReveal = (childSelector, options = {}) => {
    const containerRef = useRef(null);

    const {
        y = 30,
        x = 0,
        opacity = 0,
        duration = 0.6,
        stagger = 0.1,
        ease = 'power2.out',
        start = 'top 85%',
        once = true
    } = options;

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const children = container.querySelectorAll(childSelector);
        if (!children.length) return;

        gsap.set(children, { opacity, y, x });

        const animation = gsap.to(children, {
            opacity: 1,
            y: 0,
            x: 0,
            duration,
            stagger,
            ease,
            scrollTrigger: {
                trigger: container,
                start,
                toggleActions: once ? 'play none none none' : 'play none none reverse'
            }
        });

        return () => {
            animation.kill();
            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === container) t.kill();
            });
        };
    }, [childSelector, y, x, opacity, duration, stagger, ease, start, once]);

    return containerRef;
};

/**
 * Hook for pulsing/breathing animation
 * @param {Object} options - Animation options
 * @returns {React.RefObject} - Ref to attach to the element
 */
export const usePulse = (options = {}) => {
    const ref = useRef(null);

    const {
        scale = 1.2,
        duration = 4,
        ease = 'power1.inOut'
    } = options;

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const animation = gsap.to(element, {
            scale,
            duration,
            ease,
            repeat: -1,
            yoyo: true
        });

        return () => {
            animation.kill();
        };
    }, [scale, duration, ease]);

    return ref;
};

/**
 * Initialize GSAP scroll animations on a container with data attributes
 * Call this in useEffect to set up animations declaratively
 */
export const initScrollAnimations = () => {
    // Reveal animations
    gsap.utils.toArray('[data-gsap-reveal]').forEach(element => {
        const y = element.dataset.gsapY || 30;
        const x = element.dataset.gsapX || 0;
        const delay = element.dataset.gsapDelay || 0;
        const duration = element.dataset.gsapDuration || 0.8;

        gsap.set(element, { opacity: 0, y: Number(y), x: Number(x) });

        gsap.to(element, {
            opacity: 1,
            y: 0,
            x: 0,
            duration: Number(duration),
            delay: Number(delay),
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Stagger animations
    gsap.utils.toArray('[data-gsap-stagger-container]').forEach(container => {
        const selector = container.dataset.gsapStaggerContainer;
        const children = container.querySelectorAll(selector);
        const stagger = container.dataset.gsapStagger || 0.1;

        gsap.set(children, { opacity: 0, y: 30 });

        gsap.to(children, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: Number(stagger),
            ease: 'power2.out',
            scrollTrigger: {
                trigger: container,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });
};

export default { useScrollReveal, useStaggerReveal, usePulse, initScrollAnimations };
