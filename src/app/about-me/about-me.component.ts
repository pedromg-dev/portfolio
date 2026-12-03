import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { LightboxService } from '../services/lightbox.service';

@Component({
  selector: 'app-about-me',
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.css'
})
export class AboutMeComponent {
  constructor(
    private lightbox: LightboxService,
    private translate: TranslateService
  ) {}

  onStageMove(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement | null;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
    el.classList.add('is-lit');
  }

  onStageLeave(event: MouseEvent): void {
    const el = event.currentTarget as HTMLElement | null;
    el?.classList.remove('is-lit');
  }

  openPortraitLightbox(): void {
    this.lightbox.open([
      {
        src: 'assets/images/my-profile-picture.png',
        alt: 'Pedro Antonio Moya García',
        title: 'Pedro Antonio Moya García',
        subtitle: this.translate.instant('FullStackDeveloper')
      }
    ]);
  }
}
