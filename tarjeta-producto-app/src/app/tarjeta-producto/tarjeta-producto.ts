import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [CurrencyPipe],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css',
})
export class TarjetaProducto {
  @Input() titulo: string = 'Producto';
  @Input() descripcion: string = 'Descripción del producto';
  @Input() precio: number = 0;
  @Input() imagen: string = 'https://via.placeholder.com/300x200';

  agregarAlCarrito(): void {
    console.log(`Producto "${this.titulo}" añadido al carrito`);
    alert(`¡"${this.titulo}" ha sido añadido al carrito!`);
  }
}
