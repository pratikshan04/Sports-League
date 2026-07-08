import { Routes } from '@angular/router';
import { Leagues } from '../pages/leagues/leagues';
import { Seasons } from '../pages/seasons/seasons';

export const routes: Routes = [
  {
    path: '',
    component: Leagues,
  },
  {
    path: 'seasons/:leagueId',
    component: Seasons,
  },
];
