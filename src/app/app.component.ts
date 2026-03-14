import { Component } from '@angular/core';
import { FileManagerComponent } from './components/file-manager/file-manager.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FileManagerComponent],
  template: `<app-file-manager></app-file-manager>`,
  styleUrls: ['./app.component.css'] 
})
export class AppComponent {} 