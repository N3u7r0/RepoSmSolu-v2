import { Component } from '@angular/core';
import { tareaService } from '../../service/tarea.service';
import { Tarea } from '../../interface/Tarea';
@Component({
  selector: 'app-tabla-tareas',
  imports: [],
  templateUrl: './tabla-tareas.html',
  styleUrl: './tabla-tareas.scss',
})
export class TablaTareas {
  constructor(private tareasServicio: tareaService) {
    //cargo el serv en el constructor para llame al fecht cuando se mota el componente
    this.tareasServicio.cargarTareas();
  }

  get tareas(): Tarea[] {
    return this.tareasServicio.tareasArr();
  }

  checkTarea(tarea: Tarea) {
    let tareaCumplida = { ...tarea, cumplido: !tarea.cumplido };
    console.log("desde el componente ",tareaCumplida);
    
    this.tareasServicio.editarTarea(tareaCumplida);
  }

  borrarTarea(tarea:Tarea){
    this.tareasServicio.eliminarTarea(tarea);
  }
}
