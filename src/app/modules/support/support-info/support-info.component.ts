import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface SupportInfoItem {
  title: string;
  description: string;
  icon: string;
}

interface SupportInfo {
  title: string;
  description: string;
  eyebrow: string;
  icon: string;
  items: SupportInfoItem[];
}

@Component({
  selector: 'app-support-info',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './support-info.component.html',
  styleUrl: './support-info.component.scss',
})
export class SupportInfoComponent {
  private readonly route = inject(ActivatedRoute);

  readonly supportInfo = this.route.snapshot.data['supportInfo'] as SupportInfo;
}
