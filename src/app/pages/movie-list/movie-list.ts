import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';
@Component({
  selector: 'app-movie-list',
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit {
  loading = signal(true);
  error = signal<string | null>(null);
  constructor(public movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.loadAll();
  }

  loadAll() {
    this.loading.set(true);
    this.error.set(null);

    this.movieService.loadMovies();
    this.loading.set(false);
  }

  filter(genreId: number) {
    this.loading.set(true);
    this.error.set(null);

    // Client-side filtering (sync)
    this.movieService.filterByGenre(genreId);

    this.loading.set(false);
  }

  open(id: number) {
    this.router.navigate(['/movie', id]);
  }
}
