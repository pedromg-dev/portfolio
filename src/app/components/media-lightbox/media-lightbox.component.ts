import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';
import { LightboxItem, LightboxService, LightboxState } from '../../services/lightbox.service';

@Component({
  selector: 'app-media-lightbox',
  templateUrl: './media-lightbox.component.html',
  styleUrls: ['./media-lightbox.component.css']
})
export class MediaLightboxComponent implements OnInit, OnDestroy {
  state: LightboxState = { isOpen: false, items: [], index: 0 };
  private sub?: Subscription;

  constructor(
    public lightbox: LightboxService,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object
  ) {}

  get currentItem(): LightboxItem | null {
    return this.state.items[this.state.index] ?? null;
  }

  get formattedIndex(): string {
    return String(this.state.index + 1).padStart(2, '0');
  }

  get formattedTotal(): string {
    return String(this.state.items.length).padStart(2, '0');
  }

  ngOnInit(): void {
    this.sub = this.lightbox.state$.subscribe((nextState) => {
      this.state = nextState;
      if (isPlatformBrowser(this.platformId)) {
        this.document.body.style.overflow = nextState.isOpen ? 'hidden' : '';
      }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (isPlatformBrowser(this.platformId)) {
      this.document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.state.isOpen) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      this.lightbox.close();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.lightbox.next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.lightbox.prev();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.lightbox.close();
    }
  }
}
