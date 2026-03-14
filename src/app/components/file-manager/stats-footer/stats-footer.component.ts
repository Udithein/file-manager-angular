import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileItem } from '../../../models/file.model';
import { FileSizePipe } from '../../../utils/file.utils';

@Component({
  selector: 'app-stats-footer',
  standalone: true,
  imports: [CommonModule, FileSizePipe],
  template: `
    <footer [class]="'mt-8 p-6 rounded-2xl border transition-colors ' + 
                      (darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-gray-50 border-gray-100')">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm text-gray-600" [class.text-gray-400]="darkMode">
        
        <div class="space-y-1">
          <p>Файлов: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.total }}</span></p>
          <p>Размер: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.totalSize | fileSize }}</span></p>
          <p>Средний размер: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.averageSize | fileSize }}</span></p>
        </div>

        <div class="space-y-1 min-w-0 border-t border-b sm:border-0 py-2 sm:py-0">
          <p class="truncate" [title]="largestFile?.name">
            Самый большой: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ largestFile?.name || '-' }}</span>
          </p>
          <p class="truncate" [title]="newestFile?.name">
            Самый новый: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ newestFile?.name || '-' }}</span>
          </p>
          <p class="truncate" [title]="oldestFile?.name">
            Самый старый: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ oldestFile?.name || '-' }}</span>
          </p>
        </div>

        <div class="space-y-1">
          <p>Изображения: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.imageCount }}</span></p>
          <p>PDF: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.pdfCount }}</span></p>
          <p>Прочие: <span class="font-bold text-gray-900" [class.text-white]="darkMode">{{ stats.otherCount }}</span></p>
        </div>

      </div>
    </footer>
  `
})
export class StatsFooterComponent {
  @Input() stats: any;
  @Input() largestFile: FileItem | null = null;
  @Input() newestFile: FileItem | null = null;
  @Input() oldestFile: FileItem | null = null;
  @Input() darkMode = false;
}