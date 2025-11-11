import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MovieService } from '../services/movie';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movie-search',
  standalone: true,// <-- fondamentale
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <h2>Film Popolari</h2>
    <div class="movies">
      <div *ngFor="let movie of movies" class="movie">
        <a [routerLink]="['/movie', movie.id]">
          <img [src]="'https://image.tmdb.org/t/p/w500' + movie.poster_path" alt="{{ movie.title }}">
        </a>
        <p>{{ movie.title }}</p>
      </div>
    </div>
  `,
  styleUrls: ['./movie-list.component.css']
})
export class MovieListComponent implements OnInit {
  movies: any[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getPopularMovies().subscribe(res => this.movies = res.results);
  }
}
