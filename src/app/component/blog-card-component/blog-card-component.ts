import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogPostSummary, formatDate } from '../../shared/blog/blog.index';

/** Blog yazı kartı; başlık bağlantısı tüm kartı kaplar. */
@Component({
  selector: 'app-blog-card-component',
  imports: [RouterLink],
  templateUrl: './blog-card-component.html',
  styleUrl: './blog-card-component.css',
})
export class BlogCardComponent {
  readonly post = input.required<BlogPostSummary>();
  readonly formatDate = formatDate;
}
