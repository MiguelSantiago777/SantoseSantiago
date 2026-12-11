import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { Icon } from '../shared/icon';
import { SITE, whatsappLink } from '../data/site';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Icon],
  template: `
    <header [class.compact]="scrolled()" [class.menu-open]="open()">
      <div class="utility">
        <div class="container util-inner">
          <span>{{ site.address.street }} · {{ site.address.city }}, {{ site.address.state }}</span>
          <span class="util-links">
            <a [href]="wa" target="_blank" rel="noopener">{{ site.phoneDisplay }}</a>
            <a [href]="'mailto:' + site.email">{{ site.email }}</a>
            <a [href]="'https://www.instagram.com/' + site.instagram + '/'" target="_blank" rel="noopener">Instagram</a>
          </span>
        </div>
      </div>

      <div class="main">
        <div class="container main-inner">
          <a routerLink="/" class="brand" aria-label="Santos & Santiago Advogadas Associadas — início">
            <img src="img/emblema.png" alt="" width="160" height="151" />
            <span class="words">
              <span class="name">Santos <span class="amp">&amp;</span> Santiago</span>
              <span class="sub">Advogadas Associadas</span>
            </span>
          </a>

          <nav [class.open]="open()" aria-label="Principal">
            @for (item of links; track item.path) {
              <a
                [routerLink]="item.path"
                routerLinkActive="active"
                [routerLinkActiveOptions]="{ exact: item.path === '/' }"
                >{{ item.label }}</a
              >
            }
            <a class="btn nav-btn" [href]="wa" target="_blank" rel="noopener">
              <app-icon name="whatsapp" [size]="17" [stroke]="1.6" /> Fale conosco
            </a>
          </nav>

          <button
            class="burger"
            type="button"
            [attr.aria-expanded]="open()"
            [attr.aria-label]="open() ? 'Fechar menu' : 'Abrir menu'"
            (click)="open.set(!open())"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    header {
      position: fixed;
      inset: 0 0 auto;
      z-index: 50;
      background: var(--white);
      transition: box-shadow 0.25s;
    }
    header.compact {
      box-shadow: 0 1px 0 var(--line), 0 8px 24px -18px rgba(29, 33, 39, 0.25);
    }
    .utility {
      background: var(--stone);
      border-bottom: 1px solid var(--line);
      font-size: 0.78rem;
      color: var(--muted);
      overflow: hidden;
      max-height: 2.4rem;
      transition: max-height 0.25s;
    }
    header.compact .utility {
      max-height: 0;
      border-bottom-width: 0;
    }
    .util-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 2.4rem;
    }
    .util-links {
      display: flex;
      gap: 1.75rem;
      a:hover {
        color: var(--brand);
      }
    }
    .main {
      border-bottom: 1px solid var(--line);
    }
    .main-inner {
      display: flex;
      align-items: center;
      gap: 2rem;
      height: 5.85rem;
      transition: height 0.25s;
    }
    header.compact .main-inner {
      height: 4.6rem;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      margin-right: auto;
      img {
        width: 3.6rem;
        height: auto;
        transition: width 0.25s;
      }
    }
    header.compact .brand img {
      width: 3rem;
    }
    .words {
      display: flex;
      flex-direction: column;
      line-height: 1;
      border-left: 1px solid var(--line-dark);
      padding-left: 0.9rem;
    }
    .name {
      font-family: var(--serif);
      font-size: 1.28rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--ink);
      white-space: nowrap;
    }
    .amp {
      color: var(--brand);
      text-transform: none;
    }
    .sub {
      margin-top: 0.45rem;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--muted);
    }
    nav {
      display: flex;
      align-items: center;
      gap: 2rem;
      a:not(.btn) {
        position: relative;
        font-size: 0.9rem;
        font-weight: 500;
        color: var(--ink);
        padding: 0.5rem 0;
      }
      a:not(.btn)::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2px;
        background: var(--brand);
        transform: scaleX(0);
        transition: transform 0.25s;
      }
      a:not(.btn):hover::after,
      a.active::after {
        transform: scaleX(1);
      }
    }
    .nav-btn {
      margin-left: 0.5rem;
    }
    .burger {
      display: none;
    }

    @media (max-width: 1080px) {
      .utility {
        display: none;
      }
      .main-inner,
      header.compact .main-inner {
        height: 4.6rem;
      }
      .brand img,
      header.compact .brand img {
        width: 2.9rem;
      }
      .burger {
        display: grid;
        gap: 5px;
        place-content: center;
        width: 2.75rem;
        height: 2.75rem;
        background: none;
        border: 1px solid var(--line-dark);
        border-radius: var(--radius-sm);
        cursor: pointer;
        span {
          width: 18px;
          height: 1.5px;
          background: var(--ink);
          transition:
            transform 0.25s,
            opacity 0.25s;
        }
      }
      .menu-open .burger span:nth-child(1) {
        transform: translateY(6.5px) rotate(45deg);
      }
      .menu-open .burger span:nth-child(2) {
        opacity: 0;
      }
      .menu-open .burger span:nth-child(3) {
        transform: translateY(-6.5px) rotate(-45deg);
      }
      nav {
        position: fixed;
        inset: 4.6rem 0 0;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 1rem var(--gutter) 2rem;
        background: var(--white);
        visibility: hidden;
        opacity: 0;
        transition:
          opacity 0.2s,
          visibility 0.2s;
        a:not(.btn) {
          font-family: var(--serif);
          font-size: 1.6rem;
          padding: 1rem 0;
          border-bottom: 1px solid var(--line);
        }
        a:not(.btn)::after {
          display: none;
        }
        a.active {
          color: var(--brand);
        }
      }
      nav.open {
        visibility: visible;
        opacity: 1;
      }
      .nav-btn {
        margin: 2rem 0 0;
      }
    }
    @media (max-width: 420px) {
      .name {
        font-size: 0.98rem;
        letter-spacing: 0.03em;
      }
      .sub {
        font-size: 0.58rem;
        letter-spacing: 0.18em;
      }
    }
  `,
})
export class Header {
  protected readonly site = SITE;
  protected readonly scrolled = signal(false);
  protected readonly open = signal(false);
  protected readonly wa = whatsappLink();
  protected readonly links = [
    { path: '/', label: 'Início' },
    { path: '/o-escritorio', label: 'O escritório' },
    { path: '/areas-de-atuacao', label: 'Áreas de atuação' },
    { path: '/socias', label: 'Sócias' },
    { path: '/contato', label: 'Contato' },
  ];

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.open.set(false));
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(typeof window !== 'undefined' && window.scrollY > 10);
  }
}
