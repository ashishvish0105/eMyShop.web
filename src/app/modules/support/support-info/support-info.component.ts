import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { parseSupportRouteData } from '../support-page.model';

@Component({
  selector: 'app-support-info',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './support-info.component.html',
  styleUrl: './support-info.component.scss',
})
export class SupportInfoComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(
    this.route.data.pipe(map(parseSupportRouteData)),
    { initialValue: null },
  );

  readonly supportPage = computed(() => this.routeData()?.supportInfo ?? null);
  readonly searchTerm = signal('');
  readonly activeCategory = signal('all');
  readonly activeFaqCategory = signal('all');
  readonly openFaqIndex = signal<number | null>(0);

  readonly filteredHelpItems = computed(() => {
    const page = this.supportPage();
    if (page?.kind !== 'help') {
      return [];
    }

    const query = this.searchTerm().trim().toLowerCase();
    const category = this.activeCategory();

    return page.items.filter((item) => {
      const categoryMatches =
        category === 'all' || item.categoryId === category;
      const searchMatches =
        !query
        || item.title.toLowerCase().includes(query)
        || item.description.toLowerCase().includes(query);

      return categoryMatches && searchMatches;
    });
  });

  readonly filteredFaqItems = computed(() => {
    const page = this.supportPage();
    if (page?.kind !== 'faq') {
      return [];
    }

    const category = this.activeFaqCategory();
    return category === 'all'
      ? page.items
      : page.items.filter((item) => item.categoryId === category);
  });

  constructor() {
    effect(() => {
      const page = this.supportPage();
      if (page) {
        this.searchTerm.set('');
        this.activeCategory.set('all');
        this.activeFaqCategory.set('all');
        this.openFaqIndex.set(0);
      }
    });
  }

  setSearchTerm(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  selectCategory(categoryId: string): void {
    this.activeCategory.set(categoryId);
  }

  selectFaqCategory(categoryId: string): void {
    this.activeFaqCategory.set(categoryId);
    this.openFaqIndex.set(0);
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((openIndex) => openIndex === index ? null : index);
  }
}
