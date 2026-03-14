import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drag-drop-layer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="active"
      [class]="['fixed inset-0 z-50 flex flex-col items-center justify-center', overlayClass]"
      (click)="onClick()"
    >
      <div [class]="['rounded-2xl p-10 w-full max-w-lg mx-4 border-4 border-dashed shadow-2xl', dropZoneClass]">
        <div class="text-center">
          <div class="text-6xl mb-6">📂</div>
          <h3 [class]="['text-2xl font-bold mb-2', textClass]">
            Перетащите файлы сюда
          </h3>
          <p [class]="['mb-6', textSecondaryClass]">
            Отпустите, чтобы добавить файлы в менеджер
          </p>
          <div [class]="['text-sm', hintClass]">
            Поддерживаются любые типы файлов
          </div>
        </div>
      </div>
      <div class="mt-4 text-white text-sm">Нажмите в любом месте, чтобы отменить</div>
    </div>
  `,
  styles: []
})
export class DragDropLayerComponent {
  @Input() darkMode = false;
  @Output() filesDropped = new EventEmitter<FileList>();

  active = false;
  private dragCounter = 0;

  get overlayClass() {
    return 'bg-black/70 backdrop-blur-sm transition-all duration-150';
  }

  get dropZoneClass() {
    return this.darkMode 
      ? 'bg-gray-800 border-blue-400/60' 
      : 'bg-white border-blue-500/50';
  }

  get textClass() {
    return this.darkMode ? 'text-white' : 'text-gray-800';
  }

  get textSecondaryClass() {
    return this.darkMode ? 'text-gray-300' : 'text-gray-600';
  }

  get hintClass() {
    return this.darkMode ? 'text-gray-400' : 'text-gray-500';
  }

  @HostListener('window:dragenter', ['$event'])
  onDragEnter(event: DragEvent) {
    if (!this.hasFiles(event.dataTransfer)) return;
    this.dragCounter++;
    this.active = true;
  }

  @HostListener('window:dragover', ['$event'])
  onDragOver(event: DragEvent) {
    if (!this.hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    this.active = true;
  }

  @HostListener('window:dragleave', ['$event'])
  onDragLeave(event: DragEvent) {
    if (!this.hasFiles(event.dataTransfer)) return;
    this.dragCounter--;
    if (this.dragCounter <= 0) {
      this.dragCounter = 0;
      this.active = false;
    }
  }

  @HostListener('window:drop', ['$event'])
  onDrop(event: DragEvent) {
    if (!this.hasFiles(event.dataTransfer)) return;
    event.preventDefault();
    event.stopPropagation();
    this.dragCounter = 0;
    this.active = false;
    
    if (event.dataTransfer?.files) {
      this.filesDropped.emit(event.dataTransfer.files);
    }
  }

  onClick() {
    this.active = false;
    this.dragCounter = 0;
  }

  private hasFiles(dataTransfer: DataTransfer | null): boolean {
    if (!dataTransfer) return false;
    const types = Array.from(dataTransfer.types ?? []);
    return types.includes('Files');
  }
}