import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MovieService } from '../services/movie';


@Component({
  selector: 'app-movie-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movie-search.component.html',
  styleUrls: ['./movie-search.component.css']
})
export class MovieSearchComponent {
  query: string = '';
  movies: any[] = [];

  constructor(private movieService: MovieService) {}

  search() {
    if (this.query.trim()) {
      this.movieService.searchMovies(this.query).subscribe(res => this.movies = res.results);
    } else {
      this.movies = [];
    }
  }
}
