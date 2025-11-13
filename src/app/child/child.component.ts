import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../posts.service';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html'
})
export class ChildComponent {
  postsService = inject(PostsService);
  posts = this.postsService.posts;
}
