import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../data/site';

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <section class="page-head">
      <div class="container">
        <nav class="crumbs" aria-label="Você está em">
          <a routerLink="/">Início</a><span>/</span><span>Política de Privacidade</span>
        </nav>
        <h1 class="title-xl">Política de privacidade</h1>
      </div>
    </section>
    <section class="section">
      <div class="container prose">
        <p>
          Esta política explica como o Santos &amp; Santiago Advogadas Associadas trata os dados pessoais enviados por
          meio deste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>
        <h2>Dados coletados</h2>
        <p>
          Coletamos apenas os dados que você informa voluntariamente no formulário de contato: nome, telefone, e-mail
          (opcional), assunto e a mensagem enviada.
        </p>
        <h2>Finalidade</h2>
        <p>
          Os dados são usados exclusivamente para responder ao seu contato e, se for o caso, iniciar o atendimento
          jurídico. Não vendemos nem compartilhamos seus dados com terceiros para fins comerciais.
        </p>
        <h2>Sigilo profissional</h2>
        <p>
          Todas as informações recebidas são tratadas sob o dever de sigilo profissional previsto no Estatuto da
          Advocacia e no Código de Ética e Disciplina da OAB.
        </p>
        <h2>Cookies</h2>
        <p>Este site não utiliza cookies de rastreamento ou publicidade.</p>
        <h2>Seus direitos</h2>
        <p>
          Você pode solicitar a qualquer momento o acesso, a correção ou a exclusão dos seus dados pelo e-mail
          <a [href]="'mailto:' + site.email">{{ site.email }}</a>.
        </p>
      </div>
    </section>
  `,
  styles: `
    .prose {
      max-width: 46rem;
      color: var(--text);
      h2 {
        font-size: 1.6rem;
        color: var(--ink);
        margin: 2.5rem 0 0.75rem;
      }
      a {
        color: var(--brand-dark);
      }
    }
  `,
})
export class Privacy {
  protected readonly site = SITE;
}
