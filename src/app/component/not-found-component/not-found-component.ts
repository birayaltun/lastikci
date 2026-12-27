import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../shared/site.data';

/** 404 — bilinmeyen her adreste gösterilir; adres değişmez, sayfa noindex'tir (app.routes.ts). */
@Component({
  selector: 'app-not-found-component',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './not-found-component.html',
  styleUrl: './not-found-component.css',
})
export class NotFoundComponent {
  readonly site = SITE;
}
