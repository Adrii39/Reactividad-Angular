import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../posts.service';

@Component({
  selector: 'app-parent', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parent.component.html'
})
export class ParentComponent {
  postsService = inject(PostsService);
  posts = this.postsService.posts;
}
