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
      padding: clamp(3.5rem, 7vw, 5rem) 0;
      background: var(--brand-tint);
      border-top: 1px solid var(--line);
    }
    .inner {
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
