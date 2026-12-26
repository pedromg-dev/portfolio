import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandLogoComponent {
  @Input() showWordmark: boolean = true;
  @Input() compact: boolean = false;
  @Input() onHero: boolean = false;
  @Input() showLocation: boolean = false;
}
