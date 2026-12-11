import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-head" style="min-height: 70vh">
      <div class="container">
        <span class="label">Erro 404</span>
        <h1 class="title-xl">Página não encontrada</h1>
        <p class="lead">O endereço que você procurou não existe ou foi alterado.</p>
        <a class="btn" routerLink="/" style="margin-top: 2rem">Voltar ao início</a>
      </div>
    </section>
  `,
})
export class NotFound {}
