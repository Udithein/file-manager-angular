import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileItem } from '../../../models/file.model';
import { FileSizePipe, DateRuPipe, FileEmojiPipe } from '../../../utils/file.utils';

@Component({
  selector: 'app-file-card',
  standalone: true,
  imports: [CommonModule, FileSizePipe, DateRuPipe, FileEmojiPipe],
  template: `
    <div [class]="'relative p-5 rounded-2xl border transition-all duration-300 select-none cursor-default ' + 
                  (darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm')">
      
      <div class="flex items-start justify-between mb-4">
        <input
          type="checkbox"
          [checked]="checked"
          (change)="onToggle($event)"
          class="w-4 h-4 mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
        
        <div class="flex items-center gap-3">
          <span [class]="'text-[10px] font-black px-1.5 py-0.5 rounded border uppercase ' + 
                         (darkMode ? 'bg-gray-700 text-gray-300 border-gray-600' : 'bg-gray-50 text-gray-700 border-gray-200')">
            {{ file.name.split('.').pop() }}
          </span>

          <button 
            (click)="onPreview($event)"
            type="button"
            [class]="'relative group w-14 h-14 flex items-center justify-center rounded-xl text-3xl transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer ' + 
                      (darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100')"
          >
            {{ file.type | fileEmoji }}
          </button>
        </div>
      </div>

      <div class="space-y-1 overflow-hidden mb-4">
        <h3 [class]="'font-bold truncate ' + (darkMode ? 'text-white' : 'text-gray-900')" [title]="file.name">
          {{ file.name }}
        </h3>
        <p class="text-xs text-gray-500">
          {{ file.size | fileSize }} • {{ file.createdAt | dateRu }}
        </p>
      </div>

      <div class="flex gap-2">
        <button
          (click)="onDownload($event)"
          class="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
        >
          Скачать
        </button>
        <button
          (click)="onDelete($event)"
          class="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
        >
          🗑️
        </button>
      </div>
    </div>
  `
})
export class FileCardComponent {
  @Input() file!: FileItem;
  @Input() checked = false;
  @Input() darkMode = false;

  @Output() toggleSelect = new EventEmitter<void>();
  @Output() preview = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() download = new EventEmitter<any>();

  onToggle(event: Event) {
    event.stopPropagation();
    this.toggleSelect.emit();
  }

  onPreview(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.preview.emit(this.file.id);
  }

  onDelete(event: Event) {
    event.stopPropagation();
    this.delete.emit(this.file.id);
  }

  onDownload(event: Event) {
    event.stopPropagation();
    this.download.emit(this.file.id);
  }
}