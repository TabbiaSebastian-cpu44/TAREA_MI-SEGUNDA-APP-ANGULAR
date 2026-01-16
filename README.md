# ProductStore - Gestión de Productos

Aplicación web en **Angular 21** para gestión de inventario con soporte de múltiples imágenes, pipes personalizados y diseño moderno estilo e-commerce.

![Angular](https://img.shields.io/badge/Angular-21.0-DD0031?style=flat-square&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript)

---

## Características

-  CRUD completo de productos
-  Múltiples imágenes por producto (hasta 5)
-  Carga de imágenes por URL o archivos locales
-  Pipe personalizado de descuentos (15% y 25%)
-  Pipes estándar (`currency`, `date`)
-  Diseño responsive inspirado en Shopify/Mercado Libre
-  Validaciones de formulario

---

## Tecnologías

- Angular 21.0.6
- TypeScript 5.9.3
- RxJS 7.8.2
- Standalone Components

---

## Instalación

### Requisitos
- Node.js v18+
- npm v9+
- Angular CLI v21+

### Pasos
```bash
# 1. Clonar repositorio
git clone https://github.com/TabbiaSebastian-cpu44/gestion-productos-limpio.git
cd gestion-productos-limpio

# 2. Instalar dependencias
npm install

# 3. Ejecutar aplicación
ng serve

# 4. Abrir en navegador
http://localhost:4200
```

---

## 📁 Estructura
```
src/app/
├── components/lista-productos/    # Componente principal
├── services/productos.service.ts  # Servicio de datos
├── pipes/descuento.pipe.ts        # Pipe personalizado
└── app.component.ts               # Componente raíz
```

---

## Uso

### Agregar Producto
1. Click en **"+ Nuevo Producto"**
2. Completa nombre y precio (requeridos)
3. Agrega imágenes (URL o archivos)
4. Click en **"Agregar Producto"**

### Eliminar Producto
1. Click en el botón **🗑️** del producto
2. Confirma la eliminación

---

## Solución de Problemas

### La página muestra "Cargando..." indefinidamente
```bash
Remove-Item -Recurse -Force .angular
npm install
ng serve
```

### Puerto 4200 ocupado
```bash
ng serve --port 4201
```

---

## Autor

**[Octavio Sebastian Tabbia]**
- Curso: Desarrollo en Angular - Módulo 1, Unidad 3
- GitHub: [@TabbiaSebastian-cpu44]
- Email: octaviosebastiantabbia@gmail.com

---

## Bibliografía

- Angular Team. (2025). *Angular Documentation*. https://angular.dev
- Angular Team. (2025). *Understanding dependency injection*. https://angular.dev/guide/di
- Freeman, A. (2020). *Pro Angular 9* (6ª ed.). Apress.

---
