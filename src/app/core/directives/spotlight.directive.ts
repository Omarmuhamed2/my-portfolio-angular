import {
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
 * Writes the pointer position onto the host as `--pointer-x` /
 * `--pointer-y` so a stylesheet can paint a glow that follows the
 * cursor.
 *
 * The listener is attached directly rather than through
 * `@HostListener` on purpose: a host binding would notify Angular
 * on every pointer move and drag the whole app through change
 * detection. Here nothing but two custom properties change, and
 * the write is throttled to one animation frame.
 */
@Directive({
  selector: '[appSpotlight]'
})
export class SpotlightDirective
  implements OnDestroy {

  private readonly host: HTMLElement =
    inject(ElementRef).nativeElement;

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  private frame = 0;
  private pointerX = 0;
  private pointerY = 0;

  private readonly onPointerMove =
    (event: PointerEvent): void => {
      const box =
        this.host.getBoundingClientRect();

      this.pointerX =
        event.clientX - box.left;

      this.pointerY =
        event.clientY - box.top;

      if (this.frame) {
        return;
      }

      this.frame =
        requestAnimationFrame(() => {
          this.frame = 0;

          this.host.style.setProperty(
            '--pointer-x',
            `${this.pointerX}px`
          );

          this.host.style.setProperty(
            '--pointer-y',
            `${this.pointerY}px`
          );
        });
    };

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    /* Coarse pointers never hover, so there is nothing to track. */
    if (
      !window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      ).matches
    ) {
      return;
    }

    this.host.addEventListener(
      'pointermove',
      this.onPointerMove,
      { passive: true }
    );
  }

  ngOnDestroy(): void {
    this.host.removeEventListener(
      'pointermove',
      this.onPointerMove
    );

    if (this.frame) {
      cancelAnimationFrame(this.frame);
    }
  }
}
