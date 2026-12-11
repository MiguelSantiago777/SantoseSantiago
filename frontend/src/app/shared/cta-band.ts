import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from './icon';
import { Reveal } from './reveal';
import { SITE, whatsappLink } from '../data/site';

@Component({
  selector: 'app-cta-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Reveal],
  template: `
    <section>
      <div class="container inner" appReveal>
        <div>
          <h2 class="title-l">{{ title() }}</h2>
          <p>{{ text() }}</p>
        </div>
        <div class="actions">
          <a class="btn" [href]="wa" target="_blank" rel="noopener">
            <app-icon name="whatsapp" [size]="17" [stroke]="1.6" /> WhatsApp {{ site.phoneDisplay }}
          </a>
          <a class="btn btn--outline" routerLink="/contato">Enviar mensagem</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    section {
      padding: 0 0 clamp(3.5rem, 7vw, 5rem);
    }
    .inner {
      padding-top: clamp(2.5rem, 5vw, 3.5rem);
      padding-bottom: clamp(2.5rem, 5vw, 3.5rem);
      background: var(--brand-tint);
      border-radius: var(--radius-lg);
      max-width: calc(var(--container) - 2 * var(--gutter));
      width: calc(100% - 2 * var(--gutter));
      padding-left: clamp(1.5rem, 4vw, 3.5rem);
      padding-right: clamp(1.5rem, 4vw, 3.5rem);
      display: grid;
      gap: 2rem;
      align-items: center;
      @media (min-width: 900px) {
        grid-template-columns: 1fr auto;
        gap: 4rem;
      }
    }
    p {
      margin: 0.9rem 0 0;
      max-width: 36rem;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
  `,
})
export class CtaBand {
  readonly title = input('Fale com o escritório');
  readonly text = input(
    'Conte o seu caso. Atendemos presencialmente em Mesquita e online em todo o Rio de Janeiro, de segunda a sexta.',
  );
  protected readonly site = SITE;
  protected readonly wa = whatsappLink('Olá! Gostaria de agendar um atendimento.');
}
