import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type ToastKind = 'success' | 'error' | 'info';

export interface ToastItem {
  id: number;
  message: string;
  kind: ToastKind;
}

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed right-4 top-4 z-[60] flex flex-col gap-2">
      <div
        *ngFor="let toast of toasts"
        [class]="['min-w-[220px] max-w-[360px] rounded-xl border px-4 py-3 shadow-lg backdrop-blur', toastClass(toast.kind)]"
        role="status"
        aria-live="polite"
      >
        <div class="text-sm font-medium">{{ toast.message }}</div>
      </div>
    </div>
  `,
  styles: []
})
export class ToastComponent {
  @Input() toasts: ToastItem[] = [];

  toastClass(kind: ToastKind): string {
    const base = 'bg-white/90 text-gray-900';
    const borders = {
      success: 'border-emerald-200',
      error: 'border-red-200',
      info: 'border-gray-200'
    };
    return `${base} ${borders[kind] || borders.info}`;
  }
}