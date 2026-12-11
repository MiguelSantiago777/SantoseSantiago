import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Foto com cantos retos, recorte controlado e leve zoom ao passar o mouse. */
@Component({
  selector: 'app-portrait',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img
    [src]="src()"
    [alt]="alt()"
    [style.aspect-ratio]="ratio()"
    [style.object-position]="position()"
    [attr.loading]="eager() ? 'eager' : 'lazy'"
    decoding="async"
  />`,
  styles: `
    :host {
      display: block;
      overflow: hidden;
      border-radius: var(--radius-lg);
      isolation: isolate;
      background: var(--stone-2);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
    :host(.zoom:hover) img {
      transform: scale(1.03);
    }
  `,
})
export class Portrait {
  readonly src = input.required<string>();
  readonly alt = input('');
  readonly ratio = input('4 / 5');
  readonly position = input('center 25%');
  readonly eager = input(false);
}
