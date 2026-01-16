import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'descuento',
  standalone: true
})
export class DescuentoPipe implements PipeTransform {
  transform(valor: number, porcentaje: number = 10): number {
    if (!valor || valor < 0) {
      return 0;
    }
    
    if (porcentaje < 0 || porcentaje > 100) {
      return valor;
    }

    return valor - (valor * porcentaje / 100);
  }
}