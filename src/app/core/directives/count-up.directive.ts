import {
  AfterViewInit,
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject
} from '@angular/core';

import {
  isPlatformBrowser
} from '@angular/common';

/**
 * Counts the host's own number up from zero the first time it
 * scrolls into view.
 *
 * The text already in the DOM is the source of truth — `3+`
 * counts to 3 and keeps the `+`, `24h` counts to 24 and keeps the
 * `h`. Anything without a leading number is left alone, so the
 * directive can be dropped onto a whole row of stats without
 * checking each one first.
 */
@Directive({
  selector: '[appCountUp]'
})
export class CountUpDirective
  implements AfterViewInit, OnDestroy {

  private readonly host: HTMLElement =
    inject(ElementRef).nativeElement;

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  private observer?: IntersectionObserver;
  private frame = 0;

  ngAfterViewInit(): void {
    if (!this.isBrowser) {
      return;
    }

    const original =
      (this.host.textContent ?? '').trim();

    const match =
      /^(\D*)(\d+)(.*)$/s.exec(original);

    if (!match) {
      return;
    }

    const [, prefix, digits, suffix] = match;
    const target = Number(digits);

    if (
      !Number.isFinite(target) ||
      target === 0 ||
      !('IntersectionObserver' in window) ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return;
    }

    /* Hold the final width so the row does not jump while counting. */
    this.host.style.display = 'inline-block';
    this.host.style.minWidth =
      `${this.host.getBoundingClientRect().width}px`;

    this.host.textContent =
      `${prefix}0${suffix}`;

    this.observer =
      new IntersectionObserver(
        entries => {
          if (!entries[0]?.isIntersecting) {
            return;
          }

          this.observer?.disconnect();

          this.run(
            prefix,
            target,
            suffix
          );
        },
        { threshold: 0.6 }
      );

    this.observer.observe(this.host);
  }

  private run(
    prefix: string,
    target: number,
    suffix: string
  ): void {
    const duration = 1100;
    const start = performance.now();

    const step = (now: number): void => {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      /* Ease out so it decelerates into the final number. */
      const eased =
        1 - Math.pow(1 - progress, 3);

      this.host.textContent =
        `${prefix}${Math.round(
          target * eased
        )}${suffix}`;

      if (progress < 1) {
        this.frame =
          requestAnimationFrame(step);

        return;
      }

      this.frame = 0;
      this.host.style.minWidth = '';
    };

    this.frame =
      requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
  }
}
