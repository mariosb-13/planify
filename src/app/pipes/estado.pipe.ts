import { Pipe, PipeTransform } from '@angular/core';
import { TaskStatus } from '../models/Task';

@Pipe({
  name: 'estado'
})
export class EstadoPipe implements PipeTransform {

  transform(value: TaskStatus): string {
    switch (value) {
      case 'completed':
        return 'Completada'
      case 'in-progress':
        return 'En progreso'
      case 'pending':
        return 'Pendiente'
    }
  }

}
