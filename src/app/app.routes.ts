import { Routes } from '@angular/router';
import { MovieList } from '../app/pages/movie-list/movie-list';
import { MovieDetail } from '../app/pages/movie-detail/movie-detail';

export const routes: Routes = [
  {
    path: '',
    component: MovieList,
  },
  {
    path: 'movie/:id',
    component: MovieDetail,
  },
];
