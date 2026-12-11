import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS } from '../data/site';
import { Reveal } from './reveal';

/** Lista de áreas em linhas finas, no estilo "Expertise" dos grandes escritórios. */
@Component({
  selector: 'app-area-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Reveal],
  template: `
    <ul [class.detailed]="detailed()">
      @for (a of areas; track a.slug; let i = $index) {
        <li [appReveal]="(i % 2) * 80">
          <a [routerLink]="['/areas-de-atuacao', a.slug]">
            <span class="txt">
              <h3>{{ a.title }}</h3>
              <span class="sum">{{ a.summary }}</span>
              @if (detailed()) {
                <span class="topics">{{ a.topics.slice(0, 4).join(' · ') }}</span>
              }
            </span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      column-gap: 4rem;
      border-top: 1px solid var(--line-dark);
      @media (min-width: 860px) {
        grid-template-columns: 1fr 1fr;
      }
    }
    li {
      border-bottom: 1px solid var(--line);
    }
    a {
      display: flex;
      align-items: flex-start;
      gap: 1.5rem;
      padding: 1.9rem 0;
    }
    .txt {
      flex: 1;
      display: grid;
      gap: 0.45rem;
    }
    h3 {
      font-size: 1.45rem;
      transition: color 0.2s;
    }
    .sum {
      font-size: 0.95rem;
      color: var(--text);
    }
    .topics {
      font-size: 0.85rem;
      color: var(--muted);
    }
    .arrow {
      display: grid;
      place-items: center;
      flex: none;
      width: 2.1rem;
      height: 2.1rem;
      margin-top: 0.2rem;
      border: 1px solid var(--line-dark);
      border-radius: 50%;
      color: var(--brand);
      transition:
        background 0.2s,
        color 0.2s,
        border-color 0.2s;
    }
    a:hover h3 {
      color: var(--brand-dark);
    }
    a:hover .arrow {
      background: var(--brand);
      border-color: var(--brand);
      color: var(--white);
    }
  `,
})
export class AreaList {
  readonly detailed = input(false);
  protected readonly areas = AREAS;
}
