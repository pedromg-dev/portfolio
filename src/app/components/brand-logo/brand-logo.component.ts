import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.component.html',
  styleUrl: './brand-logo.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BrandLogoComponent {
  private static nextId = 0;

  @Input() showWordmark: boolean = true;
  @Input() compact: boolean = false;
  @Input() onHero: boolean = false;

  readonly gradId = `pm-p-grad-${++BrandLogoComponent.nextId}`;
}
