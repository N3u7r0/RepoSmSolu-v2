import { Injectable, signal } from '@angular/core';
import { Tarea } from '../interface/Tarea';
@Injectable({
  providedIn: 'root',
})
export class tareaService {
  urlApi = 'http://localhost:8080/api/tareas';
  tareasArr = signal<Tarea[]>([]);

  cargarTareas() {
    fetch(this.urlApi)
      .then((response) => response.json())
      .then(data => {
        console.log('tareas cargadas: ' , data);
        this.tareasArr.set(data);
      })
      .catch((err) => console.error(err));
  }
  guardarTarea(tarea: string) {
    fetch(this.urlApi, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({tarea:tarea}),
    })
      .then((res) => res.json())
      .then((data:Tarea) => {
        console.log('tarea guardada: ', data);
        this.tareasArr.update((tareas) => [...tareas, data]);
      })
      .catch((err) => console.error(err));
  }

  editarTarea(tarea: Tarea) {
    
    fetch(`${this.urlApi}/${tarea.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(tarea),
    })
      .then((res) => res.json())
      .then((data: Tarea) => {
        console.log('tareas editada: ' , data);
        this.tareasArr.update((tareas) => tareas.map((t) => (t.id === data.id ? data : t)));
      })
      .catch((err) => console.error(err));
  }

  eliminarTarea(tarea: Tarea) {
    fetch(`${this.urlApi}/${tarea.id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((data) => {
        console.log('tarea eliminada: ' , data);
        this.tareasArr.update((tareas) => tareas.filter((t) => t.id !== tarea.id));
      })
      .catch((err) => console.error(err));
  }
}
