import { Routes, RouterModule } from '@angular/router';
import { MovieSearchComponent } from './movie-search/movie-search';
import { MovieListComponent } from './movie-list/movie-list';
import { MovieDetailComponent } from './movie-details/movie-details';
import { Component } from '@angular/core';


const routes: Routes = [
  { path: '', component: MovieSearchComponent }, // route di default
  { path: 'movies', component: MovieListComponent },
  { path: 'movie/:id', component: MovieDetailComponent }
];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule.forRoot(routes)],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
