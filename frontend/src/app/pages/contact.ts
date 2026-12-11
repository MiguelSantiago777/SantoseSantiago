import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AREAS, MAPS_LINK, SITE, whatsappLink } from '../data/site';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ReactiveFormsModule, Icon, Reveal],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs" aria-label="Você está em"><a routerLink="/">Início</a><span>/</span><span>Contato</span></nav>
        <h1 class="title-xl">Contato</h1>
        <p class="lead">
          Envie uma mensagem pelo formulário, WhatsApp, e-mail ou Instagram. Respondemos em horário comercial, de
          segunda a sexta.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container layout">
        <aside class="channels" appReveal>
          <a class="channel" [href]="wa" target="_blank" rel="noopener">
            <app-icon name="whatsapp" [size]="22" />
            <span><small>WhatsApp</small>{{ site.phoneDisplay }}</span>
          </a>
          <a class="channel" [href]="'mailto:' + site.email">
            <app-icon name="mail" [size]="22" />
            <span><small>E-mail</small>{{ site.email }}</span>
          </a>
          <a class="channel" [href]="'https://www.instagram.com/' + site.instagram + '/'" target="_blank" rel="noopener">
            <app-icon name="instagram" [size]="22" />
            <span><small>Instagram</small>&#64;{{ site.instagram }}</span>
          </a>
          <a class="channel" [href]="maps" target="_blank" rel="noopener">
            <app-icon name="pin" [size]="22" />
            <span
              ><small>Endereço</small>{{ site.address.street }} — {{ site.address.city }}, {{ site.address.state }}<br />CEP
              {{ site.address.zip }}</span
            >
          </a>
          <div class="channel static">
            <app-icon name="clock" [size]="22" />
            <span><small>Horário</small>{{ site.hours }}</span>
          </div>
        </aside>

        <div class="form-wrap" appReveal="150">
          @if (status() === 'sent') {
            <div class="done">
              <app-icon name="check" [size]="40" [stroke]="1" />
              <h2 class="title-m">Mensagem enviada.</h2>
              <p>Obrigada pelo contato. Retornaremos em breve, em horário comercial.</p>
              <a class="btn" [href]="wa" target="_blank" rel="noopener">
                <app-icon name="whatsapp" [size]="16" [stroke]="1.5" /> Prefere o WhatsApp?
              </a>
            </div>
          } @else {
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <h2 class="title-m">Envie uma mensagem</h2>
              <div class="row">
                <label>
                  <span>Nome completo</span>
                  <input formControlName="name" autocomplete="name" required />
                  @if (invalid('name')) {
                    <em class="err">Informe o seu nome.</em>
                  }
                </label>
                <label>
                  <span>Telefone / WhatsApp</span>
                  <input formControlName="phone" type="tel" autocomplete="tel" inputmode="tel" required />
                  @if (invalid('phone')) {
                    <em class="err">Informe um telefone válido.</em>
                  }
                </label>
              </div>
              <div class="row">
                <label>
                  <span>E-mail <i>(opcional)</i></span>
                  <input formControlName="email" type="email" autocomplete="email" />
                  @if (invalid('email')) {
                    <em class="err">E-mail inválido.</em>
                  }
                </label>
                <label>
                  <span>Assunto</span>
                  <select formControlName="area">
                    <option value="">Selecione…</option>
                    @for (a of areas; track a.slug) {
                      <option [value]="a.title">{{ a.title }}</option>
                    }
                    <option value="Outro assunto">Outro assunto</option>
                  </select>
                </label>
              </div>
              <label>
                <span>Como podemos ajudar?</span>
                <textarea formControlName="message" rows="5" required></textarea>
                @if (invalid('message')) {
                  <em class="err">Escreva uma breve descrição (mínimo de 10 caracteres).</em>
                }
              </label>
              <!-- honeypot anti-spam: humanos não veem este campo -->
              <input class="hp" formControlName="website" tabindex="-1" autocomplete="off" aria-hidden="true" />
              <label class="consent">
                <input type="checkbox" formControlName="consent" />
                <span
                  >Concordo com o uso dos meus dados para retorno do contato, conforme a
                  <a routerLink="/politica-de-privacidade">Política de Privacidade</a>.</span
                >
              </label>
              @if (invalid('consent')) {
                <em class="err">É preciso concordar para enviarmos o retorno.</em>
              }
              @if (status() === 'error') {
                <p class="err box">
                  Não foi possível enviar agora. Tente novamente ou fale conosco pelo
                  <a [href]="wa" target="_blank" rel="noopener">WhatsApp</a>.
                </p>
              }
              <button class="btn" type="submit" [disabled]="status() === 'sending'">
                {{ status() === 'sending' ? 'Enviando…' : 'Enviar mensagem' }}
                <app-icon name="arrow" [size]="16" [stroke]="1.5" />
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .layout {
      display: grid;
      gap: clamp(3rem, 6vw, 5rem);
      align-items: start;
      @media (min-width: 960px) {
        grid-template-columns: 5fr 7fr;
      }
    }
    .channels {
      display: grid;
      border-top: 1px solid var(--line-dark);
    }
    .channel {
      display: flex;
      gap: 1.1rem;
      align-items: flex-start;
      padding: 1.4rem 0;
      border-bottom: 1px solid var(--line);
      font-size: 1.02rem;
      line-height: 1.5;
      color: var(--ink);
      word-break: break-word;
      app-icon {
        color: var(--brand);
        flex: none;
        margin-top: 0.15rem;
      }
      small {
        display: block;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--muted);
        margin-bottom: 0.25rem;
      }
    }
    a.channel:hover {
      color: var(--brand-dark);
    }
    .form-wrap {
      padding: clamp(1.75rem, 4vw, 3rem);
      background: var(--stone);
      border: 1px solid var(--line);
      border-radius: var(--radius-lg);
    }
    form {
      display: grid;
      gap: 1.4rem;
    }
    form h2 {
      margin-bottom: 0.25rem;
    }
    .row {
      display: grid;
      gap: 1.4rem;
      @media (min-width: 640px) {
        grid-template-columns: 1fr 1fr;
      }
    }
    label {
      display: grid;
      gap: 0.45rem;
      > span {
        font-size: 0.85rem;
        font-weight: 500;
        color: var(--ink);
      }
      i {
        font-style: normal;
        font-weight: 400;
        color: var(--muted);
      }
    }
    input,
    select,
    textarea {
      width: 100%;
      font: inherit;
      font-size: 0.98rem;
      color: var(--ink);
      background: var(--white);
      border: 1px solid var(--line-dark);
      border-radius: var(--radius-sm);
      padding: 0.8rem 0.9rem;
      transition: border-color 0.2s, box-shadow 0.2s;
      &:focus {
        outline: none;
        border-color: var(--brand);
        box-shadow: 0 0 0 3px var(--brand-tint);
      }
    }
    textarea {
      resize: vertical;
    }
    .hp {
      position: absolute;
      left: -9999px;
      width: 1px;
      height: 1px;
    }
    .consent {
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      > span {
        font-size: 0.88rem;
        font-weight: 400;
        color: var(--text);
        line-height: 1.55;
      }
      input {
        width: 1.1rem;
        height: 1.1rem;
        padding: 0;
        margin-top: 0.2rem;
        accent-color: var(--brand);
        flex: none;
      }
      a {
        color: var(--brand-dark);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }
    .err {
      font-style: normal;
      font-size: 0.82rem;
      color: #b23b2a;
    }
    .box {
      margin: 0;
      a {
        text-decoration: underline;
      }
    }
    button {
      justify-self: start;
    }
    .done {
      display: grid;
      gap: 1rem;
      justify-items: start;
      color: var(--brand);
      p {
        margin: 0;
      }
    }
  `,
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly site = SITE;
  protected readonly areas = AREAS;
  protected readonly maps = MAPS_LINK;
  protected readonly wa = whatsappLink();
  protected readonly status = signal<Status>('idle');

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{8,20}$/)]],
    email: ['', [Validators.email, Validators.maxLength(160)]],
    area: [''],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(4000)]],
    consent: [false, Validators.requiredTrue],
    website: [''],
  });

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.status.set('sending');
    this.http.post('/api/contato', this.form.getRawValue()).subscribe({
      next: () => this.status.set('sent'),
      error: () => this.status.set('error'),
    });
  }
}
