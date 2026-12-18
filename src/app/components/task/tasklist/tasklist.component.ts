import { Component } from '@angular/core';
import { Task } from '../../../models/Task';
import { CommonModule } from '@angular/common';
import { PrioridadPipe } from '../../../pipes/prioridad.pipe';
import { EstadoPipe } from '../../../pipes/estado.pipe';

@Component({
  selector: 'app-tasklist',
  imports: [CommonModule, EstadoPipe, PrioridadPipe],
  templateUrl: './tasklist.component.html',
  styleUrl: './tasklist.component.css'
})
export class TasklistComponent {
  tasks: Task[] = [
    {
      id: 'task-001',
      title: 'Preparar presentación de Angular',
      description: 'Crear diapositivas sobre componentes, servicios y rutas.',
      priority: 'high',
      status: 'in-progress',
      createdAt: '2026-04-07T09:00:00',
      dueAt: '2026-04-10T18:00:00'
    },
    {
      id: 'task-002',
      title: 'Corregir prácticas de alumnos',
      description: 'Revisar los ejercicios de Angular entregados por el grupo.',
      priority: 'high',
      status: 'pending',
      createdAt: '2026-04-07T10:30:00',
      dueAt: '2026-04-09T23:59:00'
    },
    {
      id: 'task-003',
      title: 'Comprar material escolar',
      description: 'Adquirir cuadernos, rotuladores y carpetas.',
      priority: 'medium',
      status: 'completed',
      createdAt: '2026-04-06T17:00:00',
      dueAt: '2026-04-08T14:00:00'
    },
    {
      id: 'task-004',
      title: 'Preparar examen trimestral',
      description: 'Diseñar preguntas sobre componentes, servicios y formularios reactivos.',
      priority: 'medium',
      status: 'pending',
      createdAt: '2026-04-07T11:15:00',
      dueAt: '2026-04-15T09:00:00'
    },
    {
      id: 'task-005',
      title: 'Actualizar contenido de Planify',
      description: 'Añadir módulo de categorías y pruebas de visualización.',
      priority: 'low',
      status: 'completed',
      createdAt: '2026-04-05T08:45:00',
      dueAt: '2026-04-12T20:00:00'
    }
  ];

  //Copia array original
  filterTasks = structuredClone(this.tasks)

  /**
   * Método para subir la prioridad de una tarea
   * @param task 
   */
  subirPrioridad(task: Task) {
    switch (task.priority) {
      case 'medium':
        task.priority = 'high'
        break;
      case 'low':
        task.priority = 'medium'
        break;
    }
  }

  /**
   * Método para bajar la prioridad de una tarea
   * @param task 
   */
  bajarPrioridad(task: Task) {
    switch (task.priority) {
      case 'medium':
        task.priority = 'low'
        break;
      case 'high':
        task.priority = 'medium'
        break;
    }
  }

  buscarTarea(evento: Event) {
    //Traemos la etiqueta del html del campo de busqueda y la parseamos a tipo input en este caso
    const campoBusqueda = evento.target as HTMLInputElement;
    // Extraemos el valor del input que pone el usuario
    const valorBusqueda = campoBusqueda.value;


    return this.filterTasks = this.tasks.filter((t: Task) => { return t.title.toLowerCase().includes(valorBusqueda.toLowerCase()) })

  }
}
