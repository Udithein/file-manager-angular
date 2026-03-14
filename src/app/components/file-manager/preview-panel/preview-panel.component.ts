import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { FileItem } from '../../../models/file.model';
import { FileSizePipe, DateRuPipe, FileEmojiPipe } from '../../../utils/file.utils';

@Component({
  selector: 'app-preview-panel',
  standalone: true,
  imports: [CommonModule, FileSizePipe, DateRuPipe, FileEmojiPipe],
  template: `
    <div 
      *ngIf="file"
      (click)="handleClose()"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] animate-in fade-in duration-300"
    ></div>

    <div 
      *ngIf="file"
      [class]="'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95%] max-w-3xl max-h-[90vh] z-[70] overflow-hidden rounded-3xl shadow-2xl transition-all transform animate-in zoom-in-95 duration-300 ' + 
               (darkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-900')"
    >
      <div class="flex items-center justify-between p-5 border-b border-gray-100" [class.border-gray-700]="darkMode">
        <div class="flex items-center gap-3">
            <span class="text-2xl">{{ file.type | fileEmoji }}</span>
            <h2 class="font-bold truncate max-w-[200px] sm:max-w-md">{{ file.name }}</h2>
        </div>
        <button 
          (click)="handleClose()"
          class="p-2 hover:bg-gray-100 rounded-full transition-colors"
          [class.hover:bg-gray-700]="darkMode"
        >
          ✕
        </button>
      </div>

      <div class="p-6 overflow-y-auto max-h-[calc(90vh-140px)] flex flex-col items-center pr-4">
        
        <div 
          [class]="'w-full min-h-[300px] rounded-2xl mb-8 flex items-center justify-center shadow-inner overflow-hidden ' + 
                   (darkMode ? 'bg-gray-900' : 'bg-gray-50')"
        >
          <ng-container *ngIf="isImage(file) && previewUrl; else textPreview">
            <img [src]="previewUrl" [alt]="file.name" class="max-w-full max-h-[500px] object-contain shadow-sm animate-in fade-in duration-500" />
          </ng-container>
          
          <ng-template #textPreview>
            <ng-container *ngIf="isTxtFile(file); else iconPlaceholder">
              <pre 
                class="w-full p-6 text-sm font-mono whitespace-pre-wrap break-words overflow-y-auto max-h-[500px] pr-4"
                [class.text-gray-300]="darkMode"
                [class.text-gray-800]="!darkMode"
              >{{ textContent || 'Загрузка...' }}</pre>
            </ng-container>
          </ng-template>
          
          <ng-template #iconPlaceholder>
            <div class="text-9xl">{{ file.type | fileEmoji }}</div>
          </ng-template>
        </div>

        <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-gray-50/50" [class.bg-gray-900/50]="darkMode">
            <p class="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Размер</p>
            <p class="font-semibold text-lg">{{ file.size | fileSize }}</p>
          </div>
          <div class="p-4 rounded-2xl bg-gray-50/50" [class.bg-gray-900/50]="darkMode">
            <p class="text-xs text-gray-400 mb-1 uppercase tracking-wider font-bold">Дата загрузки</p>
            <p class="font-semibold text-lg">{{ file.createdAt | dateRu }}</p>
          </div>
        </div>

        <div class="w-full mt-8 flex gap-4">
          <button 
            class="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2"
          >
            <span>📥</span> Скачать оригинал
          </button>
          <button 
            (click)="handleClose()"
            [class]="'px-8 py-4 rounded-2xl font-bold transition-all ' + 
                     (darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200')"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  `
})
export class PreviewPanelComponent implements OnChanges {
  @Input() file: FileItem | null = null;
  @Input() darkMode = false;
  @Output() close = new EventEmitter<void>();

  previewUrl: SafeUrl | null = null;
  textContent: string = '';

  constructor(
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['file']) {
      this.clearPreviews();
      if (this.file) {
        this.generatePreview();
      }
    }
  }

  isImage(file: FileItem): boolean {
    return file.type.startsWith('image/') || ['jpg', 'jpeg', 'png', 'gif', 'webp'].some(ext => file.name.toLowerCase().endsWith(ext));
  }

  isTxtFile(file: FileItem): boolean {
    return file.name.toLowerCase().endsWith('.txt');
  }

  generatePreview(): void {
    if (!this.file) return;

    const rawFile = (this.file as any).rawFile;
    if (!rawFile || !(rawFile instanceof File)) return;

    if (this.isImage(this.file)) {
      const url = URL.createObjectURL(rawFile);
      this.previewUrl = this.sanitizer.bypassSecurityTrustUrl(url);
    } else if (this.isTxtFile(this.file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.textContent = e.target?.result as string;
        this.cdr.detectChanges();
      };
      reader.readAsText(rawFile, 'UTF-8');
    }
  }

  private clearPreviews(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl.toString());
      this.previewUrl = null;
    }
    this.textContent = '';
  }

  handleClose(): void {
    this.clearPreviews();
    this.close.emit();
  }
}