import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileManagerService } from '../../services/file-manager.service';
import { NotificationService } from '../../services/notification.service';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { FileGridComponent } from './file-grid/file-grid.component';
import { FileTableComponent } from './file-table/file-table.component';
import { PreviewPanelComponent } from './preview-panel/preview-panel.component';
import { StatsFooterComponent } from './stats-footer/stats-footer.component';
import { DragDropLayerComponent } from './drag-drop-layer/drag-drop-layer.component';
import { ToastComponent } from './toast/toast.component';

@Component({
  selector: 'app-file-manager',
  standalone: true,
  imports: [
    CommonModule,
    ToolbarComponent,
    FileGridComponent,
    FileTableComponent,
    PreviewPanelComponent,
    StatsFooterComponent,
    DragDropLayerComponent,
    ToastComponent
  ],
  template: `
    <div [class]="'min-h-screen p-4 md:p-8 transition-colors duration-300 ' + 
                 (darkMode() ? 'bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-900')">
      
      <app-drag-drop-layer
        [darkMode]="darkMode()"
        (filesDropped)="handleFiles($event)">
      </app-drag-drop-layer>

      <div [class]="'max-w-6xl mx-auto shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-3xl p-8 transition-colors ' + 
                   (darkMode() ? 'bg-gray-800' : 'bg-white')">
        
        <app-toolbar
          [darkMode]="darkMode()"
          [search]="fileService.search()"
          [typeFilter]="fileService.typeFilter()"
          [fileTypes]="fileService.getFileTypes()"
          [viewMode]="fileService.viewMode()"
          [sortBy]="fileService.sortBy()"
          [sortDir]="fileService.sortOrder()"
          [selectedCount]="fileService.selectedIds().length"
          (toggleDark)="toggleDarkMode()"
          (searchChange)="fileService.setSearch($event)"
          (typeFilterChange)="fileService.setTypeFilter($event)"
          (viewModeChange)="fileService.setViewMode($event)"
          (sortByChange)="fileService.setSortBy($event)"
          (toggleSortDir)="fileService.toggleSortOrder()"
          (addFiles)="handleFiles($event)"
          (deleteSelected)="deleteSelected()"
        ></app-toolbar>

        <main class="mt-6">
          <app-file-grid
            *ngIf="fileService.viewMode() === 'cards'"
            [files]="fileService.filteredFiles()"
            [selectedIds]="fileService.selectedIds()"
            [darkMode]="darkMode()"
            (toggleSelect)="fileService.toggleSelect($event)"
            (preview)="fileService.setPreview($event)"
            (deleteFile)="deleteFile($event)"
            (downloadFile)="downloadFile($event)"
          ></app-file-grid>

          <app-file-table
            *ngIf="fileService.viewMode() === 'table'"
            [files]="fileService.filteredFiles()"
            [selectedIds]="fileService.selectedIds()"
            [darkMode]="darkMode()"
            (toggleSelect)="fileService.toggleSelect($event)"
            (preview)="fileService.setPreview($event)"
            (deleteFile)="deleteFile($event)"
            (downloadFile)="downloadFile($event)"
          ></app-file-table>
        </main>

        <app-stats-footer
          [stats]="fileService.stats()"
          [largestFile]="fileService.getLargestFile()"
          [newestFile]="fileService.getNewestFile()"
          [oldestFile]="fileService.getOldestFile()"
          [darkMode]="darkMode()">
        </app-stats-footer>
      </div>

      <app-preview-panel
        [file]="fileService.getPreviewFile() || null"
        [darkMode]="darkMode()"
        (close)="fileService.setPreview(null)">
      </app-preview-panel>

      <app-toast [toasts]="notificationService.toasts()"></app-toast>
    </div>
  `
})
export class FileManagerComponent {
  darkMode = signal(false);

  constructor(
    public fileService: FileManagerService,
    public notificationService: NotificationService
  ) {}

  toggleDarkMode() {
    this.darkMode.update(v => !v);
  }

  handleFiles(fileList: FileList | null | File[]) {
    if (!fileList) return;
    
    let filesArray: File[] = [];
    
    if (fileList instanceof FileList) {
      filesArray = Array.from(fileList);
    } else if (Array.isArray(fileList)) {
      filesArray = fileList;
    }

    if (filesArray.length > 0) {
      this.fileService.addFiles(filesArray);
      this.notificationService.success(`Добавлено файлов: ${filesArray.length}`);
    }
  }

  downloadFile(id: number) {
    const fileItem = this.fileService.files().find(f => f.id === id);
    if (!fileItem) return;
    
    const file = fileItem.rawFile;
    if (!file) {
      this.notificationService.error(`Файл "${fileItem.name}" недоступен для скачивания`);
      return;
    }
    
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    link.click();
    URL.revokeObjectURL(url);
    
    this.notificationService.success(`Скачивание начато: ${file.name}`);
  }

  deleteFile(id: number) {
    this.fileService.deleteFileWithConfirm(id);
  }

  deleteSelected() {
    this.fileService.deleteSelectedWithConfirm();
  }
}