import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ViewMode, SortBy, SortDir } from '../../../models/file.model';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex flex-col gap-4 mb-6">
      <div class="flex flex-wrap justify-between items-center gap-4">
        <div class="flex items-center gap-2">
          <h1 [class]="'text-xl md:text-2xl font-bold ' + (darkMode ? 'text-white' : 'text-gray-900')">
            Файловый менеджер
          </h1>
          <span [class]="'hidden sm:inline text-xs border rounded-full px-2 py-0.5 ' + (darkMode ? 'text-gray-300 border-gray-700 bg-gray-800' : 'text-gray-400 border-gray-200 bg-gray-50')">
            drag & drop включён
          </span>
        </div>
        
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <button 
            (click)="toggleDark.emit()"
            [class]="'flex-1 sm:flex-none px-4 py-1.5 border rounded-md text-sm font-medium transition-colors ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50')"
          >
            {{ darkMode ? 'Светлая тема' : 'Тёмная тема' }}
          </button>
          <button 
            [disabled]="!selectedCount"
            (click)="deleteSelected.emit()"
            [class]="'flex-1 sm:flex-none px-4 py-1.5 border rounded-md text-sm font-medium transition-colors disabled:opacity-50 ' + (darkMode ? 'bg-gray-700 border-gray-600 text-red-400' : 'bg-gray-100 border-gray-200 text-gray-400')"
          >
            Удалить ({{ selectedCount }})
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <div class="relative flex-1 min-w-full md:min-w-[300px]">
          <input
            type="text"
            [value]="search"
            (input)="onSearchChange($event)"
            placeholder="Поиск по имени..."
            [class]="'w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900')"
          />
        </div>

        <div class="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            [value]="typeFilter"
            (change)="onTypeFilterChange($event)"
            [class]="'flex-1 md:flex-none px-4 py-2 border rounded-md text-sm focus:outline-none ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900')"
          >
            <option value="">Все типы</option>
            <option *ngFor="let type of fileTypes" [value]="type">{{ type }}</option>
          </select>

          <input #fileInput type="file" class="hidden" multiple (change)="onFileSelected($event)" />
          <button
            (click)="fileInput.click()"
            class="flex-1 md:flex-none flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <span>📂</span> Добавить
          </button>

          <select
            [value]="viewMode"
            (change)="onViewModeChangeManually($event)"
            [class]="'flex-1 md:flex-none px-4 py-2 border rounded-md text-sm focus:outline-none ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900')"
          >
            <option value="cards">Карточки</option>
            <option value="table">Таблица</option>
          </select>

          <select
            [value]="sortBy"
            (change)="onSortByChange($event)"
            [class]="'flex-1 md:flex-none px-4 py-2 border rounded-md text-sm focus:outline-none ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900')"
          >
            <option value="name">Имя</option>
            <option value="size">Размер</option>
            <option value="date">Дата</option>
          </select>

          <button 
            (click)="toggleSortDir.emit()"
            [class]="'p-2 border rounded-md transition-colors ' + (darkMode ? 'bg-gray-800 border-gray-600 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50')"
          >
            {{ sortDir === 'asc' ? '▲' : '▼' }}
          </button>
        </div>
      </div>
    </div>
  `
})
export class ToolbarComponent {
  @Input() darkMode = false;
  @Input() search = '';
  @Input() typeFilter = '';
  @Input() fileTypes: string[] = [];
  @Input() viewMode: ViewMode = 'cards';
  @Input() sortBy: SortBy = 'name';
  @Input() sortDir: SortDir = 'asc';
  @Input() selectedCount = 0;

  @Output() toggleDark = new EventEmitter<void>();
  @Output() searchChange = new EventEmitter<string>();
  @Output() typeFilterChange = new EventEmitter<string>();
  @Output() viewModeChange = new EventEmitter<ViewMode>();
  @Output() sortByChange = new EventEmitter<SortBy>();
  @Output() toggleSortDir = new EventEmitter<void>();
  @Output() addFiles = new EventEmitter<FileList>();
  @Output() deleteSelected = new EventEmitter<void>();

  onSearchChange(event: Event) {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }

  onTypeFilterChange(event: Event) {
    this.typeFilterChange.emit((event.target as HTMLSelectElement).value);
  }

  onViewModeChangeManually(event: Event) {
    this.viewModeChange.emit((event.target as HTMLSelectElement).value as ViewMode);
  }

  onSortByChange(event: Event) {
    this.sortByChange.emit((event.target as HTMLSelectElement).value as SortBy);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.addFiles.emit(input.files);
      input.value = '';
    }
  }
}