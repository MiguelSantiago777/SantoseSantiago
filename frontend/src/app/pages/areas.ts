import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AreaList } from '../shared/area-list';
import { CtaBand } from '../shared/cta-band';

@Component({
  selector: 'app-areas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, AreaList, CtaBand],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs" aria-label="Você está em">
          <a routerLink="/">Início</a><span>/</span><span>Áreas de atuação</span>
        </nav>
        <h1 class="title-xl">Áreas de atuação</h1>
        <p class="lead">
          Atuação judicial e extrajudicial em seis frentes do Direito. Não encontrou o seu caso? Fale com a gente e
          orientamos sobre o melhor caminho.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <app-area-list [detailed]="true" />
      </div>
    </section>

    <app-cta-band title="Tem uma questão em outra área?" text="Converse com a nossa equipe. Avaliamos o seu caso e indicamos o caminho adequado." />
  `,
})
export class Areas {}
