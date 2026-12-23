(function () {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const homepageHero = document.querySelector('.hero');
  if (window.gsap && homepageHero) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    const timeline = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
    timeline.from('.hero-media', { opacity: 0, scale: 1.035, duration: 1.05 })
      .from('.hero-welcome', { opacity: 0, y: 12, duration: .45 }, '-=.65')
      .from('.hero-title', { opacity: 0, y: 20, duration: .65 }, '-=.4')
      .from('.hero-headline', { opacity: 0, y: 18, duration: .55 }, '-=.38')
      .from('.hero-description, .hero-features, .hero-actions', { opacity: 0, y: 12, duration: .45, stagger: .1 }, '-=.28');
    if (window.ScrollTrigger) {
      window.gsap.to('.hero-media img', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 } });
    }
  }
  if (window.AOS) window.AOS.init({ duration: 650, easing: 'ease-out-cubic', once: true, offset: 45, disable: reduced });
  if (window.Lenis) {
    const lenis = new window.Lenis({ duration: .65, smoothWheel: true, wheelMultiplier: 1.1 });
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    if (window.gsap) {
      window.gsap.ticker.add((time) => lenis.raf(time * 1000)); window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
  }
}());
