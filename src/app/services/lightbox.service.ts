import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface LightboxItem {
  src: string;
  mobileSrc?: string;
  alt: string;
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}

export interface LightboxState {
  isOpen: boolean;
  items: LightboxItem[];
  index: number;
}

@Injectable({
  providedIn: 'root'
})
export class LightboxService {
  private readonly stateSubject = new BehaviorSubject<LightboxState>({
    isOpen: false,
    items: [],
    index: 0
  });

  readonly state$ = this.stateSubject.asObservable();

  open(items: LightboxItem[], startIndex: number = 0): void {
    if (!items.length) {
      return;
    }
    const safeIndex = Math.max(0, Math.min(items.length - 1, startIndex));
    this.stateSubject.next({
      isOpen: true,
      items,
      index: safeIndex
    });
  }

  close(): void {
    const current = this.stateSubject.value;
    if (!current.isOpen) {
      return;
    }
    this.stateSubject.next({
      ...current,
      isOpen: false
    });
  }

  next(): void {
    const current = this.stateSubject.value;
    if (!current.isOpen || current.items.length <= 1) {
      return;
    }
    this.stateSubject.next({
      ...current,
      index: (current.index + 1) % current.items.length
    });
  }

  prev(): void {
    const current = this.stateSubject.value;
    if (!current.isOpen || current.items.length <= 1) {
      return;
    }
    this.stateSubject.next({
      ...current,
      index: (current.index - 1 + current.items.length) % current.items.length
    });
  }
}
