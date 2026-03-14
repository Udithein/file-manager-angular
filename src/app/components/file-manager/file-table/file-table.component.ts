import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileItem } from '../../../models/file.model';
import { FileSizePipe, DateRuPipe, FileEmojiPipe } from '../../../utils/file.utils';

@Component({
  selector: 'app-file-table',
  standalone: true,
  imports: [CommonModule, FileSizePipe, DateRuPipe, FileEmojiPipe],
  template: `
    <section class="overflow-auto rounded-xl border border-gray-200">
      <table class="w-full table-auto text-sm">
        <thead [class]="theadClass">
          <tr>
            <th class="p-3 text-left w-[56px]">Выбор</th>
            <th class="p-3 text-left w-[64px]">Тип</th>
            <th class="p-3 text-left">Имя</th>
            <th class="p-3 text-left w-[120px]">Размер</th>
            <th class="p-3 text-left w-[140px]">Дата</th>
            <th class="p-3 text-left w-[220px]">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            *ngFor="let file of files" 
            [class]="['border-t', rowClass]"
          >
            <td class="p-3">
              <input
                type="checkbox"
                [checked]="selectedIds.includes(file.id)"
                (change)="toggleSelect.emit(file.id)"
              />
            </td>
            <td class="p-3 text-xl">{{ file.type | fileEmoji }}</td>
            <td class="p-3">
              <button
                type="button"
                class="text-left hover:underline"
                (click)="preview.emit(file.id)"
              >
                {{ file.name }}
              </button>
            </td>
            <td class="p-3">{{ file.size | fileSize }}</td>
            <td class="p-3">{{ file.createdAt | dateRu }}</td>
            <td class="p-3">
              <div class="flex gap-2 flex-wrap">
                <button
                  type="button"
                  [class]="['border rounded px-3 py-2 transition-colors', downloadBtnClass]"
                  (click)="downloadFile.emit(file.id)"
                >
                  Скачать
                </button>
                <button
                  type="button"
                  class="bg-red-50 text-red-700 border border-red-200 rounded px-3 py-2 hover:bg-red-100 transition-colors"
                  (click)="deleteFile.emit(file.id)"
                >
                  Удалить
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <div 
      *ngIf="files.length === 0" 
      [class]="['p-8 text-center rounded-xl border mt-4', emptyClass]"
    >
      Ничего не найдено
    </div>
  `,
  styles: []
})
export class FileTableComponent {
  @Input() files: FileItem[] = [];
  @Input() selectedIds: number[] = [];
  @Input() darkMode = false;

  @Output() toggleSelect = new EventEmitter<number>();
  @Output() preview = new EventEmitter<number>();
  @Output() deleteFile = new EventEmitter<number>();
  @Output() downloadFile = new EventEmitter<number>();

  get theadClass() {
    return this.darkMode 
      ? 'bg-gray-900/40 text-gray-200' 
      : 'bg-gray-50 text-gray-700';
  }

  get rowClass() {
    return this.darkMode 
      ? 'border-gray-800 hover:bg-gray-900/40' 
      : 'border-gray-200 hover:bg-gray-50';
  }

  get downloadBtnClass() {
    return this.darkMode 
      ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' 
      : 'bg-white border-gray-300 hover:bg-gray-50';
  }

  get emptyClass() {
    return this.darkMode 
      ? 'border-gray-700 text-gray-300' 
      : 'border-gray-200 text-gray-600';
  }
}