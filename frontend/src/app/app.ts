import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header';
import { Footer } from './layout/footer';
import { Icon } from './shared/icon';
import { whatsappLink } from './data/site';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, Footer, Icon],
  template: `
    <app-header />
    <main>
      <router-outlet />
    </main>
    <app-footer />
    <a class="fab" [href]="wa" target="_blank" rel="noopener" aria-label="Conversar pelo WhatsApp">
      <app-icon name="whatsapp" [size]="26" [stroke]="1.4" />
    </a>
  `,
  styles: `
    .fab {
      position: fixed;
      right: clamp(1rem, 3vw, 2rem);
      bottom: clamp(1rem, 3vw, 2rem);
      z-index: 40;
      width: 3.6rem;
      height: 3.6rem;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #1f9d55;
      color: #fff;
      box-shadow: 0 8px 22px -8px rgba(0, 0, 0, 0.35);
      transition: transform 0.2s, background 0.2s;
    }
    .fab:hover {
      transform: translateY(-3px);
      background: #198348;
    }
  `,
})
export class App {
  protected readonly wa = whatsappLink();
}
