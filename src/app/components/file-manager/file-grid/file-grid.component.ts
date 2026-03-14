import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileItem } from '../../../models/file.model';
import { FileCardComponent } from '../file-card/file-card.component';

@Component({
  selector: 'app-file-grid',
  standalone: true,
  imports: [CommonModule, FileCardComponent],
  template: `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <app-file-card
        *ngFor="let file of files"
        [file]="file"
        [checked]="selectedIds.includes(file.id)"
        [darkMode]="darkMode"
        (toggleSelect)="toggleSelect.emit(file.id)"
        (delete)="deleteFile.emit(file.id)"
        (download)="downloadFile.emit(file.id)"
        (preview)="preview.emit($event)"
      ></app-file-card>
    </div>
  `
})
export class FileGridComponent {
  @Input() files: FileItem[] = [];
  @Input() selectedIds: number[] = [];
  @Input() darkMode = false;

  @Output() toggleSelect = new EventEmitter<number>();
  @Output() preview = new EventEmitter<number>();
  @Output() deleteFile = new EventEmitter<number>();
  @Output() downloadFile = new EventEmitter<number>();
}