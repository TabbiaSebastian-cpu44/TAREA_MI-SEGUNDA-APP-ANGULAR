import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService, Producto } from '../../services/productos.service';
import { DescuentoPipe } from '../../pipes/descuento.pipe';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, DescuentoPipe],
  templateUrl: './lista-productos.component.html',
  styleUrls: ['./lista-productos.component.css']
})
export class ListaProductosComponent implements OnInit {
  productos: Producto[] = [];
  cargando: boolean = false;
  error: string = '';
  mostrarFormulario: boolean = false;

  nuevoProducto: Omit<Producto, 'id' | 'fechaAlta'> = {
    nombre: '',
    precio: 0,
    descripcion: '',
    imagenes: []
  };

  // Para manejar URLs de imágenes temporales
  nuevaImagenUrl: string = '';

  // Para preview de imágenes
  imagenesPreview: string[] = [];

  constructor(
    private productosService: ProductosService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('Constructor ejecutado');
  }

  ngOnInit(): void {
    console.log('ngOnInit ejecutado');
    this.cargarProductos();
  }

  cargarProductos(): void {
    console.log('Iniciando carga de productos...');
    this.cargando = true;
    this.error = '';

    this.productosService.getProductos().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.productos = data;
        this.cargando = false;
        this.cdr.detectChanges();
        console.log('Productos cargados:', this.productos.length);
      },
      error: (err) => {
        console.error('Error al cargar:', err);
        this.error = 'Error al cargar los productos.';
        this.cargando = false;
        this.cdr.detectChanges();
      },
      complete: () => {
        console.log('Carga completada');
      }
    });
  }

  // Agregar URL de imagen
  agregarImagen(): void {
    if (this.nuevaImagenUrl.trim()) {
      this.imagenesPreview.push(this.nuevaImagenUrl.trim());
      this.nuevaImagenUrl = '';
    }
  }

  // Eliminar imagen del preview
  eliminarImagenPreview(index: number): void {
    this.imagenesPreview.splice(index, 1);
  }

  // Manejar archivo de imagen
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      Array.from(input.files).forEach(file => {
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
          if (e.target?.result) {
            this.imagenesPreview.push(e.target.result as string);
            this.cdr.detectChanges();
          }
        };
        reader.readAsDataURL(file);
      });
    }
  }

  agregarProducto(): void {
    if (!this.validarFormulario()) {
      return;
    }

    this.cargando = true;
    this.error = '';

    const productoParaAgregar: Omit<Producto, 'id'> = {
      nombre: this.nuevoProducto.nombre,
      precio: this.nuevoProducto.precio,
      descripcion: this.nuevoProducto.descripcion,
      fechaAlta: new Date(),
      imagenes: this.imagenesPreview.length > 0 
        ? this.imagenesPreview 
        : ['https://via.placeholder.com/400?text=Sin+Imagen']
    };

    this.productosService.addProducto(productoParaAgregar).subscribe({
      next: (producto) => {
        this.productos = [...this.productos, producto];
        this.limpiarFormulario();
        this.mostrarFormulario = false;
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Error al agregar el producto.';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  eliminarProducto(id: number): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      return;
    }

    this.cargando = true;
    this.error = '';

    this.productosService.deleteProducto(id).subscribe({
      next: () => {
        this.productos = this.productos.filter(p => p.id !== id);
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Error al eliminar el producto.';
        this.cargando = false;
        console.error(err);
      }
    });
  }

  validarFormulario(): boolean {
    if (!this.nuevoProducto.nombre.trim()) {
      this.error = 'El nombre del producto es requerido.';
      return false;
    }

    if (this.nuevoProducto.precio <= 0) {
      this.error = 'El precio debe ser mayor a 0.';
      return false;
    }

    return true;
  }

  limpiarFormulario(): void {
    this.nuevoProducto = {
      nombre: '',
      precio: 0,
      descripcion: '',
      imagenes: []
    };
    this.nuevaImagenUrl = '';
    this.imagenesPreview = [];
    this.error = '';
  }

  toggleFormulario(): void {
    this.mostrarFormulario = !this.mostrarFormulario;
    if (!this.mostrarFormulario) {
      this.limpiarFormulario();
    }
  }

  // Cambiar imagen principal del producto
  cambiarImagenPrincipal(producto: Producto, index: number): void {
    if (index > 0 && index < producto.imagenes.length) {
      const temp = producto.imagenes[0];
      producto.imagenes[0] = producto.imagenes[index];
      producto.imagenes[index] = temp;
    }
  }
}