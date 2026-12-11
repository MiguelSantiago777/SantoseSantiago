import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Conta de 0 até o valor quando o número entra na tela. */
@Directive({ selector: '[appCountUp]' })
export class CountUp implements OnInit, OnDestroy {
  readonly target = input.required<number, unknown>({ alias: 'appCountUp', transform: (v) => Number(v) || 0 });
  readonly duration = input(1600);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;
  private frame = 0;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      node.textContent = String(this.target());
      return;
    }
    node.textContent = '0';
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.observer?.disconnect();
          this.run();
        }
      },
      { threshold: 0.6 },
    );
    this.observer.observe(node);
  }

  private run(): void {
    const node = this.el.nativeElement;
    const end = this.target();
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / this.duration());
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = String(Math.round(end * eased));
      if (t < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
