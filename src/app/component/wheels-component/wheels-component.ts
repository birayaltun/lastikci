import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { RevealDirective } from '../../shared/reveal.directive';
import { CtaComponent } from '../cta-component/cta-component';
import { TYRE_BRANDS, TYRES_BY_BRAND, Tyre, findTyreBrand } from '../../shared/tyre.data';

@Component({
  selector: 'app-wheels-component',
  standalone: true,
  imports: [RouterLink, RevealDirective, CtaComponent],
  templateUrl: './wheels-component.html',
  styleUrl: './wheels-component.css',
})
export class WheelsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  private readonly defaultCategory = 'lassa';
  currentCategory = this.defaultCategory;
  products: Tyre[] = [];

  /** Görseli yüklenemeyen ürünler — ikonlu panele düşer */
  failedImages = new Set<string>();

  onImageError(title: string): void {
    this.failedImages = new Set(this.failedImages).add(title);
  }

  readonly brands = TYRE_BRANDS;
  pageTitle = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      // Marka seçilmemişse (/lastikler) varsayılan marka listelenir
      this.currentCategory = params.get('categoryName') ?? this.defaultCategory;
      this.pageTitle = findTyreBrand(this.currentCategory)?.label ?? '';
      this.products = TYRES_BY_BRAND[this.currentCategory] ?? [];
    });
  }
}
