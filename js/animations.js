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
  const pageHero = document.querySelector('.page-hero');
  if (window.gsap && pageHero) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    const timeline = window.gsap.timeline({ defaults: { ease: 'power2.out' } });
    timeline.from('.page-hero .hero-media', { opacity: 0, scale: 1.025, duration: .8 })
      .from('.page-hero-content > *', { opacity: 0, y: 16, duration: .5, stagger: .08 }, '-=.45');
  }
  if (window.AOS) {
    if (!homepageHero) {
      const reveal = document.querySelectorAll('main .section-heading, main .content-grid, main .property-gallery-grid, main .info-card-grid, main .amenity-grid, main .process-grid, main .contact-connect-layout, main .tariff-document-layout, main .content-panel');
      reveal.forEach((element) => {
        if (!element.hasAttribute('data-aos')) element.setAttribute('data-aos', 'fade-up');
      });
    }
    window.AOS.init({ duration: 600, easing: 'ease-out-cubic', once: true, offset: 40, disable: reduced });
  }
  if (window.Lenis) {
    const lenis = new window.Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: .9 });
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    if (window.gsap) {
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
}());
