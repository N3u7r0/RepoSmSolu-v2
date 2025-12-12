import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TablaTareas } from "./components/tabla-tareas/tabla-tareas";
import { FormTarea } from "./components/form-tarea/form-tarea";
import { ActualizarTareas } from "./components/actualizar-tareas/actualizar-tareas";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TablaTareas, FormTarea, ActualizarTareas],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-app');
}
