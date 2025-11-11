import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app';
import { MovieListComponent } from './app/movie-list/movie-list';
import { MovieDetailComponent } from './app/movie-details/movie-details';


bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: MovieListComponent },
      { path: 'movie/:id', component: MovieDetailComponent }
    ])
  ]
});
