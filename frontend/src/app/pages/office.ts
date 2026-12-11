import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRINCIPLES, SITE } from '../data/site';
import { CtaBand } from '../shared/cta-band';
import { Portrait } from '../shared/portrait';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-office',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CtaBand, Portrait, Reveal],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs" aria-label="Você está em"><a routerLink="/">Início</a><span>/</span><span>O escritório</span></nav>
        <h1 class="title-xl">O escritório</h1>
        <p class="lead">
          Há 25 anos, o Santos &amp; Santiago acompanha pessoas e famílias da Baixada Fluminense em questões que fazem
          diferença na vida de cada uma.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container story">
        <div appReveal>
          <app-portrait src="img/dupla.jpg" alt="As sócias Cintia Santiago e Juliana Santos" ratio="4 / 5" position="center 30%" />
        </div>
        <div appReveal="100">
          <span class="label">Nossa história</span>
          <h2 class="title-l">Da advocacia de massa a um escritório de confiança</h2>
          <p class="lead">
            Fundado em {{ site.since }}, o escritório nasceu da advocacia de massa e cresceu mantendo o que importa:
            técnica apurada e atendimento próximo.
          </p>
          <p>
            São milhares de audiências, acordos e processos conduzidos com transparência, do primeiro atendimento à
            execução da sentença.
          </p>
          <p>
            A atuação institucional na OAB/RJ, em comissões de prerrogativas, OAB Mulher e responsabilidade social,
            reflete a forma como enxergamos a profissão: o Direito é serviço público, feito de escuta e compromisso.
          </p>
          <p>
            Hoje atendemos presencialmente na sede em Mesquita e de forma online em toda a Baixada Fluminense e na região
            metropolitana do Rio de Janeiro.
          </p>
          <a class="more" routerLink="/socias">Conheça as sócias</a>
        </div>
      </div>
    </section>

    <section class="section section--stone">
      <div class="container">
        <span class="label" appReveal>Como trabalhamos</span>
        <h2 class="title-l" appReveal>Princípios do nosso atendimento</h2>
        <div class="values">
          @for (p of principles; track p.title; let i = $index) {
            <div [appReveal]="i * 80">
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <span class="label" appReveal>Atendimento</span>
        <h2 class="title-l" appReveal>Do primeiro contato à solução</h2>
        <ol class="steps">
          @for (s of steps; track s.title; let i = $index) {
            <li [appReveal]="i * 80">
              <span class="step">Etapa {{ i + 1 }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .story {
      display: grid;
      gap: clamp(2.5rem, 5vw, 5rem);
      align-items: start;
      @media (min-width: 900px) {
        grid-template-columns: 5fr 7fr;
      }
      .lead {
        margin-top: 1.5rem;
      }
    }
    .values {
      margin-top: 2.5rem;
      display: grid;
      border-top: 1px solid var(--line-dark);
      @media (min-width: 760px) {
        grid-template-columns: 1fr 1fr;
        column-gap: 4rem;
      }
      div {
        padding: 1.75rem 0;
        border-bottom: 1px solid var(--line);
      }
      h3 {
        font-size: 1.35rem;
        margin-bottom: 0.5rem;
      }
      p {
        margin: 0;
      }
    }
    .steps {
      list-style: none;
      margin: 2.5rem 0 0;
      padding: 0;
      display: grid;
      gap: 2rem;
      @media (min-width: 760px) {
        grid-template-columns: repeat(2, 1fr);
      }
      @media (min-width: 1040px) {
        grid-template-columns: repeat(4, 1fr);
      }
      li {
        padding: 1.75rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
      }
      .step {
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--brand);
      }
      h3 {
        font-size: 1.3rem;
        margin: 0.75rem 0 0.6rem;
      }
      p {
        margin: 0;
        font-size: 0.95rem;
      }
    }
  `,
})
export class Office {
  protected readonly site = SITE;
  protected readonly principles = PRINCIPLES;
  protected readonly steps = [
    { title: 'Primeira conversa', text: 'Você nos conta o que aconteceu, pelo WhatsApp, por telefone ou na sede.' },
    { title: 'Análise do caso', text: 'Estudamos documentos e possibilidades e explicamos o cenário com franqueza.' },
    { title: 'Estratégia', text: 'Definimos juntos o melhor caminho: acordo, via administrativa ou processo.' },
    { title: 'Acompanhamento', text: 'Você recebe notícias de cada etapa até a conclusão do caso.' },
  ];
}
