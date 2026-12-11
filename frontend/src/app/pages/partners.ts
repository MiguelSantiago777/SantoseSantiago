import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PARTNERS, whatsappLink } from '../data/site';
import { CtaBand } from '../shared/cta-band';
import { Icon } from '../shared/icon';
import { Portrait } from '../shared/portrait';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-partners',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CtaBand, Icon, Portrait, Reveal],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs" aria-label="Você está em"><a routerLink="/">Início</a><span>/</span><span>Sócias</span></nav>
        <h1 class="title-xl">Sócias</h1>
        <p class="lead">Duas advogadas, uma mesma forma de trabalhar: técnica, presença e compromisso com cada cliente.</p>
      </div>
    </section>

    @for (p of partners; track p.slug; let odd = $odd) {
      <section class="section" [class.section--stone]="odd" [id]="p.slug">
        <div class="container profile">
          <div class="photo" appReveal>
            <app-portrait [src]="p.photo" [alt]="p.name" ratio="4 / 5" position="center 20%" />
          </div>
          <div appReveal="100">
            <span class="label">{{ p.role }}</span>
            <h2 class="title-l">{{ p.name }}</h2>
            @if (p.oab) {
              <span class="oab">{{ p.oab }}</span>
            }
            <div class="bio">
              @for (para of p.bio; track $index) {
                <p>{{ para }}</p>
              }
            </div>
            <h3 class="focus-title">Principais frentes de atuação</h3>
            <ul class="focus">
              @for (f of p.focus; track f) {
                <li>{{ f }}</li>
              }
            </ul>
            <a class="btn" [href]="wa(p.name)" target="_blank" rel="noopener">
              <app-icon name="whatsapp" [size]="17" [stroke]="1.6" /> Falar com a {{ p.name }}
            </a>
          </div>
        </div>
      </section>
    }

    <app-cta-band />
  `,
  styles: `
    .profile {
      display: grid;
      gap: clamp(2.5rem, 5vw, 5rem);
      align-items: start;
      @media (min-width: 900px) {
        grid-template-columns: 5fr 7fr;
      }
    }
    .photo {
      max-width: 30rem;
    }
    .oab {
      display: block;
      margin-top: 0.5rem;
      font-size: 0.9rem;
      color: var(--muted);
    }
    .bio {
      margin-top: 1.75rem;
      padding-top: 1.75rem;
      border-top: 1px solid var(--line);
    }
    .focus-title {
      font-family: var(--sans);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      margin: 2rem 0 0.75rem;
    }
    .focus {
      list-style: none;
      margin: 0 0 2.25rem;
      padding: 0;
      li {
        position: relative;
        padding: 0.4rem 0 0.4rem 1.25rem;
        color: var(--ink);
      }
      li::before {
        content: '';
        position: absolute;
        left: 0;
        top: 1.05rem;
        width: 0.5rem;
        height: 1px;
        background: var(--brand);
      }
    }
  `,
})
export class Partners {
  protected readonly partners = PARTNERS;
  protected wa(name: string): string {
    return whatsappLink(`Olá! Vim pelo site e gostaria de falar com a ${name}.`);
  }
}
