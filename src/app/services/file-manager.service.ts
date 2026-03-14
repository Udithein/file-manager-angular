import { Injectable, signal, computed } from '@angular/core';
import { FileItem, FileStats, ViewMode, SortBy, SortDir } from '../models/file.model';

@Injectable({
  providedIn: 'root'
})
export class FileManagerService {
  files = signal<FileItem[]>([
    { id: 1, name: 'Документ.pdf', size: 234567, type: 'application/pdf', createdAt: new Date() },
    { id: 2, name: 'Фото.jpg', size: 1450000, type: 'image/jpeg', createdAt: new Date(Date.now() - 86400000) }
  ]);

  search = signal('');
  typeFilter = signal('');
  viewMode = signal<ViewMode>('cards');
  sortBy = signal<SortBy>('name');
  sortOrder = signal<SortDir>('asc');
  selectedIds = signal<number[]>([]);
  previewId = signal<number | null>(null);

  filteredFiles = computed(() => {
    let result = this.files().filter(f => 
      f.name.toLowerCase().includes(this.search().toLowerCase()) &&
      (this.typeFilter() === '' || f.type === this.typeFilter())
    );

    return result.sort((a, b) => {
      const dir = this.sortOrder() === 'asc' ? 1 : -1;
      const sortField = this.sortBy();

      if (sortField === 'createdAt') {
        return (a.createdAt.getTime() - b.createdAt.getTime()) * dir;
      }
      
      const valA = a[sortField];
      const valB = b[sortField];

      if (typeof valA === 'string' && typeof valB === 'string') {
        return valA.localeCompare(valB) * dir;
      }
      
      if (typeof valA === 'number' && typeof valB === 'number') {
        return (valA - valB) * dir;
      }

      return 0;
    });
  });

  stats = computed((): FileStats => {
    const currentFiles = this.files();
    const totalSize = currentFiles.reduce((acc, f) => acc + f.size, 0);
    return {
      total: currentFiles.length,
      totalSize,
      averageSize: currentFiles.length ? totalSize / currentFiles.length : 0,
      imageCount: currentFiles.filter(f => f.type.startsWith('image/')).length,
      pdfCount: currentFiles.filter(f => f.type === 'application/pdf').length,
      otherCount: currentFiles.filter(f => !f.type.startsWith('image/') && f.type !== 'application/pdf').length
    };
  });

  addFiles(newFiles: File[]) {
    const newItems: FileItem[] = newFiles.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      createdAt: new Date(),
      rawFile: file
    }));
    
    this.files.update(prev => [...newItems, ...prev]);
  }

  deleteFileWithConfirm(id: number): boolean {
    const file = this.files().find(f => f.id === id);
    if (!file) return false;
    const confirmed = window.confirm(`Вы действительно хотите удалить файл "${file.name}"?`);
    if (confirmed) {
      this.deleteFile(id);
    }
    return confirmed;
  }

  deleteFile(id: number) {
    this.files.update(prev => prev.filter(f => f.id !== id));
    this.selectedIds.update(prev => prev.filter(sid => sid !== id));
    if (this.previewId() === id) this.previewId.set(null);
  }

  deleteSelectedWithConfirm(): boolean {
    const selectedCount = this.selectedIds().length;
    if (selectedCount === 0) return false;
    const confirmed = window.confirm(`Вы действительно хотите удалить ${selectedCount} выбранных файлов?`);
    if (confirmed) {
      this.deleteSelected();
    }
    return confirmed;
  }

  deleteSelected() {
    const selected = this.selectedIds();
    this.files.update(prev => prev.filter(f => !selected.includes(f.id)));
    this.selectedIds.set([]);
    this.previewId.set(null);
  }

  toggleSelect(id: number) {
    this.selectedIds.update(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }

  setPreview(id: number | null) {
    this.previewId.set(id);
  }

  getPreviewFile() {
    const id = this.previewId();
    return id ? this.files().find(f => f.id === id) : null;
  }

  getLargestFile() {
    return this.files().length ? [...this.files()].sort((a, b) => b.size - a.size)[0] : null;
  }

  getNewestFile() {
    return this.files().length ? [...this.files()].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0] : null;
  }

  getOldestFile() {
    return this.files().length ? [...this.files()].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())[0] : null;
  }

  getFileTypes() {
    return [...new Set(this.files().map(f => f.type))];
  }

  setSearch(val: string) { this.search.set(val); }
  setTypeFilter(val: string) { this.typeFilter.set(val); }
  setViewMode(val: ViewMode) { this.viewMode.set(val); }
  setSortBy(val: SortBy) { this.sortBy.set(val); }
  toggleSortOrder() { this.sortOrder.update(o => o === 'asc' ? 'desc' : 'asc'); }
}