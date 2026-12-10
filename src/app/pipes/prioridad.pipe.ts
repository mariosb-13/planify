import { Pipe, PipeTransform } from '@angular/core';
import { TaskPriority } from '../models/Task';

@Pipe({
  name: 'prioridad'
})
export class PrioridadPipe implements PipeTransform {

  transform(value: TaskPriority): string{
      switch (value) {
        case 'high':
          return 'Alta'
        case 'medium':
          return 'Media'
        case 'low':
          return 'Baja'
      }
    }

}
