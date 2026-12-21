import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { parsePolicyRouteData } from '../support-page.model';

@Component({
  selector: 'app-policy-page',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './policy-page.component.html',
  styleUrl: './policy-page.component.scss',
})
export class PolicyPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(
    this.route.data.pipe(map(parsePolicyRouteData)),
    { initialValue: null },
  );
  activeClass = signal<string>(
    this.routeData()?.policyInfo?.title ?? ''
  );

  readonly policyPage = computed(() =>
    this.routeData()?.policyInfo ?? null
  );

  scrollToSection(sectionId: string, title: string): void {

    // Update active menu
    this.activeClass.set(title);

    // Find section
    const element = document.getElementById(sectionId);

    if (!element) return;

    // Set top spacing
    const offset = 100;

    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    const offsetPosition = elementPosition - offset;

    // Scroll smoothly
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}
