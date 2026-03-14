import { Injectable, signal } from '@angular/core';
import { ToastItem, ToastKind } from '../components/file-manager/toast/toast.component';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private _toasts = signal<ToastItem[]>([]);
  toasts = this._toasts.asReadonly();
  private nextId = 1;

  show(message: string, kind: ToastKind = 'info', durationMs = 2600) {
    const id = this.nextId++;
    const toast: ToastItem = { id, message, kind };
    
    this._toasts.update(current => [...current, toast]);

    setTimeout(() => {
      this.removeToast(id);
    }, durationMs);
  }

  success(message: string, durationMs = 2600) {
    this.show(message, 'success', durationMs);
  }

  error(message: string, durationMs = 2600) {
    this.show(message, 'error', durationMs);
  }

  info(message: string, durationMs = 2600) {
    this.show(message, 'info', durationMs);
  }

  private removeToast(id: number) {
    this._toasts.update(current => current.filter(t => t.id !== id));
  }

  clear() {
    this._toasts.set([]);
  }
}