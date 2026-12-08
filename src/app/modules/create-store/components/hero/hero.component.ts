import { Component, EventEmitter, output, Output,inject, ViewEncapsulation } from '@angular/core';
import{Router} from '@angular/router'
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  // encapsulation: ViewEncapsulation.ShadowDom
})
export class HeroComponent {
  egisterClick = output<void>();
  @Output() registerClick = new EventEmitter<void>();
  isRegistrationModalOpen:boolean=false;
   private router=inject(Router)

  getStarted(): void {
    this.router.navigate(['/store/create'])
    // this.registerClick.emit();
  }

  openRegistration(): void {
  this.router.navigate(['/store/create'])
  // this.isRegistrationModalOpen = true;
}
}
