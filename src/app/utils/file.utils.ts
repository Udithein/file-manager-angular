import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateRu',
  standalone: true
})
export class DateRuPipe implements PipeTransform {
  transform(value: Date | string | undefined): string {
    if (!value) return '';
    const date = typeof value === 'string' ? new Date(value) : value;
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }
}

@Pipe({
  name: 'fileSize',
  standalone: true
})
export class FileSizePipe implements PipeTransform {
  transform(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

@Pipe({
  name: 'fileEmoji',
  standalone: true
})
export class FileEmojiPipe implements PipeTransform {
  transform(type: string): string {
    if (type.startsWith('image/')) return '🖼️';
    if (type === 'application/pdf') return '📝';
    if (type.includes('word')) return '📝';
    if (type.includes('text') || type.includes('txt')) return '📄';
    return '📁';
  }
}