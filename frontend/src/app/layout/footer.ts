import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, MAPS_LINK, SITE, whatsappLink } from '../data/site';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer>
      <div class="container top">
        <div class="brand">
          <img src="img/logo.png" alt="Santos & Santiago Advogadas Associadas" width="360" height="466" loading="lazy" />
        </div>

        <div>
          <h4>Escritório</h4>
          <ul>
            <li><a routerLink="/o-escritorio">Quem somos</a></li>
            <li><a routerLink="/socias">Sócias</a></li>
            <li><a routerLink="/areas-de-atuacao">Áreas de atuação</a></li>
            <li><a routerLink="/contato">Contato</a></li>
          </ul>
        </div>

        <div>
          <h4>Áreas de atuação</h4>
          <ul>
            @for (a of areas; track a.slug) {
              <li><a [routerLink]="['/areas-de-atuacao', a.slug]">{{ a.title }}</a></li>
            }
          </ul>
        </div>

        <div>
          <h4>Atendimento</h4>
          <address>
            <a [href]="maps" target="_blank" rel="noopener"
              >{{ site.address.street }}<br />{{ site.address.city }} – {{ site.address.state }}, CEP
              {{ site.address.zip }}</a
            >
          </address>
          <ul>
            <li><a [href]="wa" target="_blank" rel="noopener">WhatsApp {{ site.phoneDisplay }}</a></li>
            <li><a [href]="'mailto:' + site.email">{{ site.email }}</a></li>
            <li>
              <a [href]="'https://www.instagram.com/' + site.instagram + '/'" target="_blank" rel="noopener"
                >&#64;{{ site.instagram }}</a
              >
            </li>
          </ul>
        </div>
      </div>

      <div class="container bottom">
        <span>© {{ year }} Santos &amp; Santiago Advogadas Associadas</span>
        <a routerLink="/politica-de-privacidade">Política de privacidade</a>
      </div>
    </footer>
  `,
  styles: `
    footer {
      background: var(--stone);
      border-top: 1px solid var(--line);
      padding-top: clamp(3.5rem, 7vw, 5rem);
      font-size: 0.9rem;
    }
    .top {
      display: grid;
      gap: 2.5rem;
      @media (min-width: 720px) {
        grid-template-columns: 1fr 1fr;
      }
      @media (min-width: 1040px) {
        grid-template-columns: 1fr 1fr 1.2fr 1.3fr;
      }
    }
    .brand img {
      width: 8.5rem;
      height: auto;
    }
    h4 {
      font-family: var(--sans);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ink);
      margin-bottom: 1.25rem;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 0.6rem;
    }
    address {
      font-style: normal;
      margin-bottom: 1rem;
      line-height: 1.6;
    }
    a {
      color: var(--text);
      &:hover {
        color: var(--brand);
      }
    }
    .bottom {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 3.5rem;
      padding-top: 1.5rem;
      padding-bottom: 1.5rem;
      border-top: 1px solid var(--line-dark);
      font-size: 0.8rem;
      color: var(--muted);
    }
  `,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly areas = AREAS;
  protected readonly maps = MAPS_LINK;
  protected readonly wa = whatsappLink();
  protected readonly year = new Date().getFullYear();
}
