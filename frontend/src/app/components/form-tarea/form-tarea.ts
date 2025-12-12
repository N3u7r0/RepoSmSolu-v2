import { Component,signal,computed } from '@angular/core';
import { tareaService } from '../../service/tarea.service';
import { Tarea } from '../../interface/Tarea';
@Component({
  selector: 'app-form-tarea',
  imports: [],
  templateUrl: './form-tarea.html',
  styleUrl: './form-tarea.scss',
})
export class FormTarea {
  constructor (private tareasService: tareaService){}
  inputTarea =signal("");
  btnDisable = computed(()=> this.inputTarea().trim().length === 0);

 guardarTarea() {
 
 this.tareasService.guardarTarea(this.inputTarea())

  this.inputTarea.set("");
}
}
