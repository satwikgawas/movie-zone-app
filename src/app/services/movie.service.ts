import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { retry } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private API_KEY = '82a01aef67a0d40b9033bd3c0cdb3c10';
  private BASE_URL = 'https://api.themoviedb.org/3';
  movies = signal<any[]>([]);
  allMovies = signal<any[]>([]);

  constructor(private http: HttpClient) {}

  loadMovies() {
    this.http
      .get<any>(`${this.BASE_URL}/movie/popular?api_key=${this.API_KEY}`)
      .subscribe((res) => {
        this.movies.set(res.results);
        this.allMovies.set(res.results);
      });
  }

  filterByGenre(genreId: number) {
    const filtered = this.allMovies().filter((m) => m.genre_ids.includes(genreId));
    this.movies.set(filtered);
  }

  getMovieDetail(id: number) {
    debugger;
    return this.http.get(`${this.BASE_URL}/movie/${id}?api_key=${this.API_KEY}`);
  }
}
