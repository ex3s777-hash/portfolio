document.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 850, once: true, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', offset: 120 });
  }

  if (typeof gsap !== 'undefined') {
    const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTimeline
      .from('.hero .section-label', { opacity: 0, y: 18, duration: 0.6 })
      .from('.hero h1', { opacity: 0, y: 35, duration: 0.9 }, '-=0.25')
      .from('.hero__subtitle', { opacity: 0, y: 20, duration: 0.55 }, '-=0.35')
      .from('.hero__description', { opacity: 0, y: 20, duration: 0.55 }, '-=0.2')
      .from('.hero__actions .btn', { opacity: 0, y: 20, stagger: 0.16, duration: 0.55 }, '-=0.18')
      .from('.hero__highlights .stat-pill', { opacity: 0, y: 16, stagger: 0.1, duration: 0.4 }, '-=0.12')
      .from('.hero__visual', { opacity: 0, y: 50, scale: 0.95, duration: 0.9 }, '-=0.25');

    gsap.utils.toArray('.project-card, .skill-card, .timeline-card, .flow-card, .contact-card').forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          delay: index * 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%'
          }
        }
      );
    });

    gsap.utils.toArray('[data-count]').forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.dataset.suffix || '';
      const prefix = counter.dataset.prefix || '';
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(counter, {
            duration: 2.2,
            innerText: target,
            ease: 'power3.out',
            snap: { innerText: 1 },
            onUpdate: function () {
              counter.textContent = `${prefix}${Math.round(this.targets()[0].innerText)}${suffix}`;
            },
            onComplete: () => {
              counter.textContent = `${prefix}${target}${suffix}`;
            }
          });
        }
      });
    });

    gsap.to('.hero__visual', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.utils.toArray('.section-heading, .about-card').forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%'
          }
        }
      );
    });
  }

  const words = ['مطور ويب Full Stack', 'مطور Flutter', 'متخصص Laravel وPHP'];
  const subtitle = document.querySelector('.hero__subtitle');
  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  const type = () => {
    if (!subtitle) return;
    const currentWord = words[wordIndex];
    subtitle.textContent = currentWord.slice(0, letterIndex);

    if (!deleting && letterIndex < currentWord.length) {
      letterIndex += 1;
      setTimeout(type, 90);
    } else if (deleting && letterIndex > 0) {
      letterIndex -= 1;
      setTimeout(type, 55);
    } else {
      deleting = !deleting;
      if (!deleting) wordIndex = (wordIndex + 1) % words.length;
      setTimeout(type, 900);
    }
  };

  type();
});
