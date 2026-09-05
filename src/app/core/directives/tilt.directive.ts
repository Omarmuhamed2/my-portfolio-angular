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
 * Leans the host slightly towards the pointer.
 *
 * Like `appSpotlight`, the listeners are attached directly instead
 * of through `@HostListener` so that a pointer move never wakes
 * change detection. All the directive writes are two custom
 * properties; the stylesheet decides what to do with them.
 */
@Directive({
  selector: '[appTilt]'
})
export class TiltDirective
  implements OnDestroy {

  /** Maximum rotation in degrees on each axis. */
  readonly tiltStrength = input(5);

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

      /* -0.5 .. 0.5 from the centre of the card. */
      const relativeX =
        (event.clientX - box.left) /
          box.width - 0.5;

      const relativeY =
        (event.clientY - box.top) /
          box.height - 0.5;

      const strength = this.tiltStrength();

      this.nextY = relativeX * strength;
      this.nextX = -relativeY * strength;

      if (this.frame) {
        return;
      }

      this.frame =
        requestAnimationFrame(() => {
          this.frame = 0;

          this.host.style.setProperty(
            '--tilt-x',
            `${this.nextX.toFixed(2)}deg`
          );

          this.host.style.setProperty(
            '--tilt-y',
            `${this.nextY.toFixed(2)}deg`
          );
        });
    };

  private readonly onPointerLeave =
    (): void => {
      this.host.style.setProperty(
        '--tilt-x',
        '0deg'
      );

      this.host.style.setProperty(
        '--tilt-y',
        '0deg'
      );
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
