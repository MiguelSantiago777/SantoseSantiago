import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, MAPS_LINK, PARTNERS, PRINCIPLES, SITE, whatsappLink } from '../data/site';
import { AreaList } from '../shared/area-list';
import { CountUp } from '../shared/count-up';
import { CtaBand } from '../shared/cta-band';
import { Icon } from '../shared/icon';
import { Portrait } from '../shared/portrait';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AreaList, CountUp, CtaBand, Icon, Portrait, Reveal],
  template: `
    <!-- ===== Capa ===== -->
    <section class="hero">
      <div class="hero-text">
        <span class="label" appReveal>Advocacia desde {{ site.since }}</span>
        <h1 class="title-xl" appReveal="80">Advocacia com escuta, técnica e compromisso.</h1>
        <p class="lead" appReveal="160">
          Escritório de advogadas em Mesquita, com atuação em Direito do Consumidor, do Trabalho, Previdenciário, Cível e
          de Família. Atendimento presencial e online em toda a Baixada Fluminense.
        </p>
        <div class="actions" appReveal="240">
          <a class="btn" [href]="wa" target="_blank" rel="noopener">
            <app-icon name="whatsapp" [size]="17" [stroke]="1.6" /> Falar com uma advogada
          </a>
          <a class="btn btn--outline" routerLink="/areas-de-atuacao">Áreas de atuação</a>
        </div>
      </div>
      <div class="hero-photo">
        <app-portrait
          src="img/dupla.jpg"
          alt="Dra. Cintia Santiago e Dra. Juliana Santos, sócias do escritório"
          ratio="auto"
          position="center 30%"
          [eager]="true"
        />
      </div>
    </section>

    <!-- ===== Números ===== -->
    <section class="facts">
      <div class="container">
        <dl>
          <div appReveal><dt>{{ site.since }}</dt><dd>ano de fundação</dd></div>
          <div appReveal="80"><dt><span appCountUp="25">25</span> anos</dt><dd>de atuação contínua</dd></div>
          <div appReveal="160"><dt><span [appCountUp]="areas.length">{{ areas.length }}</span> áreas</dt><dd>do Direito atendidas</dd></div>
          <div appReveal="240"><dt><span [appCountUp]="site.cities.length">{{ site.cities.length }}</span> cidades</dt><dd>da Baixada e do Rio</dd></div>
        </dl>
      </div>
    </section>

    <!-- ===== Quem somos ===== -->
    <section class="section">
      <div class="container split">
        <div appReveal>
          <span class="label">Quem somos</span>
          <h2 class="title-l">Um escritório construído sobre a confiança dos clientes.</h2>
        </div>
        <div appReveal="100">
          <p class="lead">
            Fundado em {{ site.since }}, o Santos &amp; Santiago nasceu da advocacia de massa e cresceu mantendo o que
            importa: técnica apurada e atendimento próximo.
          </p>
          <p>
            São milhares de audiências, acordos e processos conduzidos com transparência, do primeiro atendimento à
            execução da sentença. A atuação institucional na OAB/RJ, em comissões de prerrogativas, OAB Mulher e
            responsabilidade social, reflete a forma como as sócias enxergam a profissão.
          </p>
          <a class="more" routerLink="/o-escritorio">Conheça o escritório</a>
        </div>
      </div>
    </section>

    <!-- ===== Áreas ===== -->
    <section class="section section--stone">
      <div class="container">
        <div class="head" appReveal>
          <div>
            <span class="label">Áreas de atuação</span>
            <h2 class="title-l">Como podemos ajudar</h2>
          </div>
          <a class="more" routerLink="/areas-de-atuacao">Ver todas as áreas</a>
        </div>
        <app-area-list />
      </div>
    </section>

    <!-- ===== Sócias ===== -->
    <section class="section">
      <div class="container">
        <div class="head" appReveal>
          <div>
            <span class="label">Sócias</span>
            <h2 class="title-l">Quem cuida do seu caso</h2>
          </div>
          <a class="more" routerLink="/socias">Ver perfis completos</a>
        </div>

        <div class="partners">
          @for (p of partners; track p.slug; let i = $index) {
            <article class="partner" [appReveal]="i * 100">
              <a [routerLink]="'/socias'" [fragment]="p.slug" class="photo">
                <app-portrait class="zoom" [src]="p.photo" [alt]="p.name" ratio="4 / 5" position="center 20%" />
              </a>
              <div class="p-info">
                <h3 class="title-m">
                  <a [routerLink]="'/socias'" [fragment]="p.slug">{{ p.name }}</a>
                </h3>
                <span class="role">{{ p.role }}@if (p.oab) { · {{ p.oab }} }</span>
                <p>{{ p.short }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- ===== Como trabalhamos ===== -->
    <section class="section section--stone">
      <div class="container">
        <div appReveal>
          <span class="label">Como trabalhamos</span>
          <h2 class="title-l">Proximidade em cada etapa</h2>
        </div>
        <div class="principles">
          @for (p of principles; track p.title; let i = $index) {
            <div [appReveal]="i * 80">
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ===== Onde atendemos ===== -->
    <section class="section">
      <div class="container split">
        <div appReveal>
          <span class="label">Onde atendemos</span>
          <h2 class="title-l">Sede em Mesquita, atendimento em toda a Baixada</h2>
          <p class="where">
            <a [href]="maps" target="_blank" rel="noopener">
              {{ site.address.street }} — {{ site.address.city }}, {{ site.address.state }}<br />
              CEP {{ site.address.zip }}
            </a>
          </p>
          <a class="more" [href]="maps" target="_blank" rel="noopener">Ver no mapa</a>
        </div>
        <div appReveal="100">
          <p class="lead">
            Recebemos clientes na nossa sede e também atendemos online, com a mesma atenção, em toda a região
            metropolitana do Rio de Janeiro.
          </p>
          <ul class="cities">
            @for (c of site.cities; track c) {
              <li>{{ c }}</li>
            }
          </ul>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    /* ----- capa ----- */
    .hero {
      display: grid;
      padding-top: var(--header-h);
      @media (min-width: 960px) {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        min-height: min(100svh, 56rem);
      }
      @media (max-width: 1080px) {
        padding-top: 4.6rem;
      }
    }
    .hero-text {
      display: grid;
      place-content: center;
      padding: clamp(3rem, 7vw, 5rem) var(--gutter);
      > * {
        max-width: 34rem;
      }
      @media (min-width: 960px) {
        padding: 4rem clamp(2.5rem, 6vw, 6rem);
      }
      .lead {
        margin-top: 1.5rem;
      }
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 2.25rem;
    }
    .hero-photo {
      min-height: 26rem;
      app-portrait {
        animation: hero-photo 1.5s var(--ease-out) 0.15s both;
      }
      @keyframes hero-photo {
        from {
          clip-path: inset(10% 10% 10% 10% round var(--radius-lg));
          opacity: 0;
          scale: 1.04;
        }
        to {
          clip-path: inset(0 0 0 0 round var(--radius-lg));
          opacity: 1;
          scale: 1;
        }
      }
      padding: 0 var(--gutter) 1.5rem;
      app-portrait {
        height: 100%;
      }
      @media (min-width: 960px) {
        padding: 1.75rem max(var(--gutter), calc((100vw - var(--container)) / 2 + var(--gutter))) 1.75rem 0;
      }
      @media (max-width: 959px) {
        height: 30rem;
        order: 2;
      }
    }

    /* ----- números ----- */
    .facts {
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
      dl {
        margin: 0;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        @media (min-width: 860px) {
          grid-template-columns: repeat(4, 1fr);
        }
      }
      dl > div {
        padding: 2rem 1.5rem;
        border-left: 1px solid var(--line);
      }
      dl > div:first-child,
      dl > div:nth-child(3) {
        @media (max-width: 859px) {
          border-left: 0;
          padding-left: 0;
        }
      }
      dl > div:first-child {
        border-left: 0;
        padding-left: 0;
      }
      dt {
        font-family: var(--serif);
        font-size: clamp(1.6rem, 2.4vw, 2.1rem);
        color: var(--ink);
        line-height: 1.1;
      }
      dd {
        margin: 0.35rem 0 0;
        font-size: 0.88rem;
        color: var(--muted);
      }
    }

    .split .lead + p {
      margin-top: 1rem;
    }
    .split .more {
      margin-top: 0.75rem;
    }

    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 1.5rem;
      margin-bottom: clamp(2.25rem, 4vw, 3rem);
    }

    /* ----- sócias ----- */
    .partners {
      display: grid;
      gap: 3rem 2.5rem;
      @media (min-width: 760px) {
        grid-template-columns: 1fr 1fr;
      }
    }
    .p-info {
      margin-top: 1.5rem;
      h3 a:hover {
        color: var(--brand-dark);
      }
      p {
        margin-top: 0.9rem;
        max-width: 32rem;
      }
    }
    .role {
      display: block;
      margin-top: 0.4rem;
      font-size: 0.85rem;
      color: var(--brand);
      font-weight: 500;
    }

    /* ----- como trabalhamos ----- */
    .principles {
      display: grid;
      gap: 2.5rem;
      margin-top: clamp(2.25rem, 4vw, 3rem);
      @media (min-width: 680px) {
        grid-template-columns: repeat(2, 1fr);
      }
      @media (min-width: 1040px) {
        grid-template-columns: repeat(4, 1fr);
      }
      div {
        padding-top: 1.5rem;
        border-top: 2px solid var(--brand);
      }
      h3 {
        font-size: 1.3rem;
        margin-bottom: 0.75rem;
      }
      p {
        font-size: 0.95rem;
        margin: 0;
      }
    }

    /* ----- onde atendemos ----- */
    .where {
      margin: 1.5rem 0 1.25rem;
      a {
        color: var(--ink);
      }
    }
    .cities {
      list-style: none;
      margin: 1.75rem 0 0;
      padding: 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-top: 1px solid var(--line);
      li {
        padding: 0.9rem 0;
        border-bottom: 1px solid var(--line);
        color: var(--ink);
      }
    }
  `,
})
export class Home {
  protected readonly site = SITE;
  protected readonly areas = AREAS;
  protected readonly partners = PARTNERS;
  protected readonly principles = PRINCIPLES;
  protected readonly maps = MAPS_LINK;
  protected readonly wa = whatsappLink();
}
