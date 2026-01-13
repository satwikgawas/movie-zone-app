import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {
  movie = signal<any>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  constructor(private route: ActivatedRoute, private movieService: MovieService) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.movieService.getMovieDetail(id).subscribe({
        next: (res) => {
          this.movie.set(res);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Failed to load movie details. Check your internet.');
          this.loading.set(false);
        },
      });
    }
  }
}
