import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, catchError } from 'rxjs/operators';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  fechaAlta: Date;
  descripcion?: string;
  imagenes: string[];// 
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Laptop HP',
      precio: 850.99,
      fechaAlta: new Date('2024-01-15'),
      descripcion: 'Laptop de alto rendimiento',
      imagenes: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'
      ]
    },
    {
      id: 2,
      nombre: 'Mouse Logitech',
      precio: 25.50,
      fechaAlta: new Date('2024-02-20'),
      descripcion: 'Mouse inalámbrico ergonómico',
      imagenes: [
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
      ]
    },
    {
      id: 3,
      nombre: 'Teclado Mecánico',
      precio: 120.00,
      fechaAlta: new Date('2024-03-10'),
      descripcion: 'Teclado mecánico RGB',
      imagenes: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
        'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400'
      ]
    },
    {
      id: 4,
      nombre: 'Monitor Samsung 24"',
      precio: 299.99,
      fechaAlta: new Date('2024-04-05'),
      descripcion: 'Monitor Full HD',
      imagenes: [
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'
      ]
    },
    {
      id: 5,
      nombre: 'Auriculares Sony',
      precio: 75.00,
      fechaAlta: new Date('2024-05-12'),
      descripcion: 'Auriculares con cancelación de ruido',
      imagenes: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400'
      ]
    }
  ];

  constructor() {
    console.log('ProductosService inicializado con productos:', this.productos);
  }

  getProductos(): Observable<Producto[]> {
    console.log('getProductos llamado');
    return of([...this.productos]).pipe(
      delay(500),
      catchError((error) => {
        console.error('Error en getProductos:', error);
        return throwError(() => new Error('Error al obtener productos'));
      })
    );
  }

  addProducto(producto: Omit<Producto, 'id'>): Observable<Producto> {
    const nuevoId = this.productos.length > 0 
      ? Math.max(...this.productos.map(p => p.id)) + 1 
      : 1;
    
    const nuevoProducto: Producto = {
      ...producto,
      id: nuevoId,
      fechaAlta: new Date()
    };

    this.productos.push(nuevoProducto);
    console.log('Producto agregado:', nuevoProducto);

    return of(nuevoProducto).pipe(
      delay(300),
      catchError((error) => {
        console.error('Error en addProducto:', error);
        return throwError(() => new Error('Error al agregar producto'));
      })
    );
  }

  deleteProducto(id: number): Observable<boolean> {
    const index = this.productos.findIndex(p => p.id === id);
    
    if (index === -1) {
      console.error('Producto no encontrado:', id);
      return throwError(() => new Error('Producto no encontrado'));
    }

    this.productos.splice(index, 1);
    console.log('Producto eliminado, productos restantes:', this.productos);

    return of(true).pipe(
      delay(300),
      catchError((error) => {
        console.error('Error en deleteProducto:', error);
        return throwError(() => new Error('Error al eliminar producto'));
      })
    );
  }
}