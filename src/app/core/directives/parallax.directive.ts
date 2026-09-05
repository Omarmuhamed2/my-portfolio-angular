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
 * Publishes the pointer position on the host as `--parallax-x` and
 * `--parallax-y`, each normalised to the -1 .. 1 range with 0 at the
 * centre of the element.
 *
 * Layers inside the host then move by whatever multiple of that
 * number suits their depth, so one listener drives an entire scene
 * instead of one directive per moving part.
 *
 * Same trade-off as `appSpotlight`: the listener is attached by hand
 * so pointer moves never enter Angular, and the write is collapsed
 * to one animation frame.
 */
@Directive({
  selector: '[appParallax]'
})
export class ParallaxDirective
  implements OnDestroy {

  private readonly host: HTMLElement =
    inject(ElementRef).nativeElement;

  private readonly isBrowser =
    isPlatformBrowser(inject(PLATFORM_ID));

  private frame = 0;
  private ratioX = 0;
  private ratioY = 0;

  private readonly onPointerMove =
    (event: PointerEvent): void => {
      const box =
        this.host.getBoundingClientRect();

      if (!box.width || !box.height) {
        return;
      }

      this.ratioX =
        (event.clientX - box.left) /
          box.width * 2 - 1;

      this.ratioY =
        (event.clientY - box.top) /
          box.height * 2 - 1;

      this.schedule();
    };

  /* Sliding back to centre keeps the scene from freezing mid-tilt. */
  private readonly onPointerLeave =
    (): void => {
      this.ratioX = 0;
      this.ratioY = 0;

      this.schedule();
    };

  private schedule(): void {
    if (this.frame) {
      return;
    }

    this.frame =
      requestAnimationFrame(() => {
        this.frame = 0;

        this.host.style.setProperty(
          '--parallax-x',
          this.ratioX.toFixed(3)
        );

        this.host.style.setProperty(
          '--parallax-y',
          this.ratioY.toFixed(3)
        );
      });
  }

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    /*
      Nothing to track without a hovering pointer, and the effect is
      pure decoration, so reduced-motion users opt out entirely.
    */
    if (
      !window.matchMedia(
        '(hover: hover) and (pointer: fine)'
      ).matches ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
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
