import { Component, AfterViewInit, OnDestroy, NgZone, Inject, PLATFORM_ID, Renderer2 } from '@angular/core';
import { isPlatformBrowser, NgClass, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, NgFor, NgClass],
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
  // encapsulation: ViewEncapsulation.None  ← only if component CSS still not working
})
export class AboutComponent implements AfterViewInit, OnDestroy {

  private observer!: IntersectionObserver;
  private counterObserver!: IntersectionObserver;
  private countersAnimated = false;
  private styleEl!: HTMLStyleElement;

  stats = [
    { num: '50+',  label: 'Sites Launched' },
    { num: '3+',   label: 'Years Active'   },
    { num: '98%',  label: 'Retention Rate' },
    { num: '24/7', label: 'Support'        },
  ];

  values = [
    {
      icon: '💡',
      title: 'Simplicity First',
      desc: 'We strip away complexity and build websites that are intuitive, fast, and conversion-focused.',
    },
    {
      icon: '🤝',
      title: 'True Partnership',
      desc: 'You are not just a project to us. We invest in your success and stay with you long-term.',
    },
    {
      icon: '⚡',
      title: 'Speed & Quality',
      desc: 'Fast delivery without cutting corners — every site is tested and battle-ready before launch.',
    },
    {
      icon: '💰',
      title: 'Honest Pricing',
      desc: 'Transparent quotes, zero surprises. Every local business deserves great design at a fair price.',
    },
    {
      icon: '📱',
      title: 'Mobile-First',
      desc: 'Over 70% of traffic is mobile. Every pixel is tested to look perfect on any device.',
    },
    {
      icon: '🔄',
      title: 'Ongoing Support',
      desc: 'Launch is just the beginning. We are here for updates and improvements long after go-live.',
    },
  ];

  team = [
    {
      initials: 'AK',
      name: 'Arun Kumar',
      role: 'Founder & Lead Developer',
      bio: '5+ years building scalable web apps. Passionate about helping small businesses grow digitally.',
    },
    {
      initials: 'SM',
      name: 'Sneha Mehta',
      role: 'UI/UX Designer',
      bio: 'Designer who transforms ideas into beautiful interfaces that users love to interact with.',
    },
    {
      initials: 'RV',
      name: 'Ravi Varma',
      role: 'SEO & Digital Strategy',
      bio: 'Expert in local SEO and organic growth — gets your website found by the right customers.',
    },
  ];

  constructor(
    private ngZone: NgZone,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // ── INJECT GLOBAL STYLE OVERRIDE ──────────────────────────
    // This forces the dark background even if global styles set body/html white.
    // The style tag is removed when the component is destroyed (route change).
    this.styleEl = this.renderer.createElement('style');
    const css = `
      body { background: #000000 !important; }
      app-about { display: block; background: #000000 !important; min-height: 100vh; }
      app-about .about-page { background: #000000 !important; }
    `;
    this.renderer.appendChild(this.styleEl, this.renderer.createText(css));
    this.renderer.appendChild(document.head, this.styleEl);

    this.ngZone.runOutsideAngular(() => {
      setTimeout(() => {
        this.enableAnimations();
        this.initScrollAnimations();
        this.initCounterAnimations();
      }, 60);
    });
  }

  ngOnDestroy(): void {
    // Remove the injected style when leaving the page
    if (this.styleEl && document.head.contains(this.styleEl)) {
      this.renderer.removeChild(document.head, this.styleEl);
    }
    this.observer?.disconnect();
    this.counterObserver?.disconnect();
  }

  private enableAnimations(): void {
    const wrapper = document.querySelector('.about-page');
    if (wrapper) wrapper.classList.add('js-animate-ready');
  }

  private initScrollAnimations(): void {
    const targets = document.querySelectorAll<HTMLElement>(
      '.animate, .animate-left, .animate-right, .animate-scale'
    );
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            this.observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    targets.forEach((el) => this.observer.observe(el));
  }

  private initCounterAnimations(): void {
    const statNums = document.querySelectorAll<HTMLElement>('.s-num');
    if (!statNums.length) return;

    this.counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !this.countersAnimated) {
          this.countersAnimated = true;
          statNums.forEach((el) => this.animateCounter(el));
          this.counterObserver.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const container = document.querySelector('.story-stats');
    if (container) this.counterObserver.observe(container);
  }

  private animateCounter(el: HTMLElement): void {
    const text  = el.textContent?.trim() ?? '';
    const match = text.match(/^(\d+)(.*)$/);
    if (!match) return;

    const target   = parseInt(match[1], 10);
    const suffix   = match[2] ?? '';
    const duration = 1500;
    const start    = performance.now();
    const ease     = (t: number): number => 1 - Math.pow(1 - t, 4);

    const tick = (now: number): void => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(ease(p) * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };

    el.textContent = '0' + suffix;
    requestAnimationFrame(tick);
  }
}
