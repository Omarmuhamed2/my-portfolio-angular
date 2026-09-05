import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input
} from '@angular/core';

import {
  techIconPath
} from '../../icons/tech-icons';

/**
 * Renders the brand mark for a technology name, and nothing at all
 * when that technology has no official logo - so a list can mix the
 * two without the caller checking first.
 *
 * `:host { display: none }` when empty keeps the surrounding flex gap
 * from leaving a hole where an absent icon would have been.
 */
@Component({
  selector: 'app-tech-icon',
  imports: [],
  template: `
    @if (path(); as d) {
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path [attr.d]="d" />
      </svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;

      flex-shrink: 0;
    }

    :host:empty {
      display: none;
    }

    svg {
      width: var(--tech-icon-size, 15px);
      height: var(--tech-icon-size, 15px);

      display: block;

      fill: currentColor;

      opacity: var(--tech-icon-opacity, 0.85);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TechIconComponent {
  readonly name = input.required<string>();

  protected readonly path = computed(() =>
    techIconPath(this.name())
  );
}
