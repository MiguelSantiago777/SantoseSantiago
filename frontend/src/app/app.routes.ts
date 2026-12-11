import { Routes } from '@angular/router';

const suffix = ' | Santos & Santiago Advogadas Associadas';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home').then((m) => m.Home),
    title: 'Santos & Santiago | Advogadas Associadas em Mesquita e Baixada Fluminense',
  },
  {
    path: 'o-escritorio',
    loadComponent: () => import('./pages/office').then((m) => m.Office),
    title: 'O Escritório' + suffix,
  },
  {
    path: 'areas-de-atuacao',
    loadComponent: () => import('./pages/areas').then((m) => m.Areas),
    title: 'Áreas de Atuação' + suffix,
  },
  {
    path: 'areas-de-atuacao/:slug',
    loadComponent: () => import('./pages/area-detail').then((m) => m.AreaDetail),
    title: 'Áreas de Atuação' + suffix,
  },
  {
    path: 'socias',
    loadComponent: () => import('./pages/partners').then((m) => m.Partners),
    title: 'Sócias' + suffix,
  },
  {
    path: 'contato',
    loadComponent: () => import('./pages/contact').then((m) => m.Contact),
    title: 'Contato' + suffix,
  },
  {
    path: 'politica-de-privacidade',
    loadComponent: () => import('./pages/privacy').then((m) => m.Privacy),
    title: 'Política de Privacidade' + suffix,
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
    title: 'Página não encontrada' + suffix,
  },
];
