import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { AREAS, whatsappLink } from '../data/site';
import { CtaBand } from '../shared/cta-band';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-area-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CtaBand, Icon, Reveal],
  template: `
    @if (area(); as a) {
      <section class="page-head">
        <div class="container">
          <nav class="crumbs" aria-label="Você está em">
            <a routerLink="/">Início</a><span>/</span>
            <a routerLink="/areas-de-atuacao">Áreas de atuação</a><span>/</span>
            <span>{{ a.title }}</span>
          </nav>
          <h1 class="title-xl">{{ a.title }}</h1>
          <p class="lead">{{ a.intro }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container layout">
          <div appReveal>
            <h2 class="title-l">Situações em que atuamos</h2>
            <ul class="topics">
              @for (t of a.topics; track t) {
                <li><app-icon name="check" [size]="18" [stroke]="1.8" />{{ t }}</li>
              }
            </ul>
            <p class="note">
              Cada caso é analisado individualmente. Se a sua situação não aparece na lista, fale com a gente.
            </p>
          </div>

          <aside appReveal="100">
            <h3>Fale sobre o seu caso</h3>
            <p>Atendimento presencial em Mesquita ou online, de segunda a sexta.</p>
            <a class="btn" [href]="wa()" target="_blank" rel="noopener">
              <app-icon name="whatsapp" [size]="17" [stroke]="1.6" /> Conversar no WhatsApp
            </a>
            <a class="btn btn--outline" routerLink="/contato">Enviar mensagem</a>

            <h4>Outras áreas</h4>
            <ul class="others">
              @for (o of others(); track o.slug) {
                <li><a [routerLink]="['/areas-de-atuacao', o.slug]">{{ o.title }}</a></li>
              }
            </ul>
          </aside>
        </div>
      </section>

      <app-cta-band />
    } @else {
      <section class="page-head">
        <div class="container">
          <h1 class="title-xl">Área não encontrada</h1>
          <p class="lead"><a class="more" routerLink="/areas-de-atuacao">Ver todas as áreas</a></p>
        </div>
      </section>
    }
  `,
  styles: `
    .layout {
      display: grid;
      gap: 3rem;
      align-items: start;
      @media (min-width: 960px) {
        grid-template-columns: 1fr 22rem;
        gap: 5rem;
      }
    }
    .topics {
      list-style: none;
      margin: 2rem 0 0;
      padding: 0;
      border-top: 1px solid var(--line-dark);
      li {
        display: flex;
        gap: 1rem;
        align-items: center;
        padding: 1.15rem 0;
        border-bottom: 1px solid var(--line);
        font-size: 1.05rem;
        color: var(--ink);
      }
      app-icon {
        color: var(--brand);
        flex: none;
      }
    }
    .note {
      margin-top: 1.5rem;
      color: var(--muted);
      font-size: 0.92rem;
    }
    aside {
      padding: 2rem;
      background: var(--stone);
      border: 1px solid var(--line);
      border-radius: var(--radius-lg);
      display: grid;
      gap: 0.75rem;
      h3 {
        font-size: 1.4rem;
      }
      p {
        margin: 0 0 0.5rem;
        font-size: 0.95rem;
      }
      h4 {
        margin-top: 1.5rem;
        font-family: var(--sans);
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }
    }
    .others {
      list-style: none;
      margin: 0;
      padding: 0;
      li {
        border-bottom: 1px solid var(--line);
      }
      a {
        display: block;
        padding: 0.65rem 0;
        font-size: 0.95rem;
        color: var(--ink);
        &:hover {
          color: var(--brand);
        }
      }
    }
  `,
})
export class AreaDetail {
  readonly slug = input<string>('');
  private readonly title = inject(Title);
  protected readonly area = computed(() => AREAS.find((a) => a.slug === this.slug()));
  protected readonly others = computed(() => AREAS.filter((a) => a.slug !== this.slug()));
  protected readonly wa = computed(() =>
    whatsappLink(`Olá! Vim pelo site e gostaria de falar sobre ${this.area()?.title ?? 'um caso'}.`),
  );

  constructor() {
    effect(() => {
      const a = this.area();
      if (a) this.title.setTitle(`${a.title} | Santos & Santiago Advogadas Associadas`);
    });
  }
}
