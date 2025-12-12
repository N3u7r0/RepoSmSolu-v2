import { Component } from '@angular/core';
import { tareaService } from '../../service/tarea.service';

@Component({
  selector: 'app-actualizar-tareas',
  imports: [],
  templateUrl: './actualizar-tareas.html',
  styleUrl: './actualizar-tareas.scss',
})
export class ActualizarTareas {
constructor( private tareaServicio: tareaService){
}

actualizar(){
  this.tareaServicio.cargarTareas();
}


}
