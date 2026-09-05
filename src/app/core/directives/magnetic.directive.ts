import {
  Directive,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
  input
} from '@angular/core';

import {
  isPlatformBrowser
} from '@angular/common';

/**
 * Pulls the host a few pixels towards the cursor while it hovers,
 * then lets it spring back. The effect is small on purpose: it
 * should register as "this button feels alive", not as a moving
 * target the reader has to chase.
 *
 * Listens on the parent so the pull starts slightly before the
 * pointer actually reaches the button.
 */
@Directive({
  selector: '[appMagnetic]'
})
export class MagneticDirective
  implements OnDestroy {

  /** Maximum travel in pixels. */
  readonly magneticPull = input(7);

  private readonly host: HTMLElement =
    inject(ElementRef).nativeElement;

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  private frame = 0;
  private nextX = 0;
  private nextY = 0;

  private readonly onPointerMove =
    (event: PointerEvent): void => {
      const box =
        this.host.getBoundingClientRect();

      const centreX =
        box.left + box.width / 2;

      const centreY =
        box.top + box.height / 2;

      const pull = this.magneticPull();

      this.nextX = clamp(
        (event.clientX - centreX) / 2,
        pull
      );

      this.nextY = clamp(
        (event.clientY - centreY) / 2,
        pull
      );

      this.schedule();
    };

  private readonly onPointerLeave =
    (): void => {
      this.nextX = 0;
      this.nextY = 0;

      this.schedule();
    };

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const canHover =
      window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      ).matches;

    const wantsMotion =
      !window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

    if (!canHover || !wantsMotion) {
      return;
    }

    this.host.addEventListener(
      'pointermove',
      this.onPointerMove,
      { passive: true }
    );

    this.host.addEventListener(
      'pointerleave',
      this.onPointerLeave,
      { passive: true }
    );
  }

  private schedule(): void {
    if (this.frame) {
      return;
    }

    this.frame =
      requestAnimationFrame(() => {
        this.frame = 0;

        this.host.style.setProperty(
          '--magnet-x',
          `${this.nextX.toFixed(1)}px`
        );

        this.host.style.setProperty(
          '--magnet-y',
          `${this.nextY.toFixed(1)}px`
        );
      });
  }

  ngOnDestroy(): void {
    this.host.removeEventListener(
      'pointermove',
      this.onPointerMove
    );

    this.host.removeEventListener(
      'pointerleave',
      this.onPointerLeave
    );

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
  }
}

function clamp(
  value: number,
  limit: number
): number {
  return Math.max(
    -limit,
    Math.min(limit, value)
  );
}
