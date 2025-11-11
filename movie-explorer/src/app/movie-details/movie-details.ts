import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MovieService } from '../services/movie';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-movie-search',
  standalone: true,       // <-- fondamentale
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})
export class MovieDetailComponent implements OnInit {
  movie: any;
  trailerUrl: string = '';
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.movieService.getMovieDetails(id).subscribe(res => this.movie = res);
      this.movieService.getMovieVideos(id).subscribe(res => {
        const video = res.results.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube');
        if(video) this.trailerUrl = `https://www.youtube.com/watch?v=${video.key}`;
      });
    }
  }
}
