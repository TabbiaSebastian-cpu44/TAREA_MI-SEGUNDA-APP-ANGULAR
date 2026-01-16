import { Component } from '@angular/core';
import { ListaProductosComponent } from './components/lista-productos/lista-productos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaProductosComponent],
  template: `<app-lista-productos></app-lista-productos>`,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      background-attachment: fixed;
    }
  `]
})
export class AppComponent {
  title = 'app-productos-limpio';
}