export type ViewMode = 'cards' | 'table';
export type SortBy = 'name' | 'size' | 'createdAt';
export type SortDir = 'asc' | 'desc';

export interface FileItem {
  id: number;
  name: string;
  size: number;
  type: string;
  createdAt: Date;
  rawFile?: File;
}

export interface FileStats {
  total: number;
  totalSize: number;
  averageSize: number;
  imageCount: number;
  pdfCount: number;
  otherCount: number;
}