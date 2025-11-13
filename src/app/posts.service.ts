import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  posts; // la declaramos sin inicializar

  constructor(private http: HttpClient) {
    // ahora http ya existe, podemos crear la signal
    this.posts = toSignal(
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts'),
      { initialValue: [] }
    );
  }
}
