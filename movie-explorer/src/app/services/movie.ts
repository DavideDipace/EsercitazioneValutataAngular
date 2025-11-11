import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../enviroments/environment';


@Injectable({ providedIn: 'root' })
export class MovieService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getPopularMovies(): Observable<any> {
    const params = new HttpParams()
      .set('api_key', environment.apiKey)
      .set('language', 'it-IT');
    return this.http.get(`${this.apiUrl}/movie/popular`, { params });
  }

  searchMovies(query: string): Observable<any> {
    const params = new HttpParams()
      .set('api_key', environment.apiKey)
      .set('language', 'it-IT')
      .set('query', query);
    return this.http.get(`${this.apiUrl}/search/movie`, { params });
  }

  getMovieDetails(id: string): Observable<any> {
    const params = new HttpParams()
      .set('api_key', environment.apiKey)
      .set('language', 'it-IT');
    return this.http.get(`${this.apiUrl}/movie/${id}`, { params });
  }

  getMovieVideos(id: string): Observable<any> {
    const params = new HttpParams().set('api_key', environment.apiKey);
    return this.http.get(`${this.apiUrl}/movie/${id}/videos`, { params });
  }
}
