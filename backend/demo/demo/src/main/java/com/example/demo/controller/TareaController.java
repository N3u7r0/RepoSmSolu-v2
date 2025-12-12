package com.example.demo.controller;

import com.example.demo.entity.Tarea;
import com.example.demo.service.TareaService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@CrossOrigin ("*")
@RequestMapping("/api/tareas")
@RequiredArgsConstructor
@RestController
public class TareaController {
    private final TareaService servicio;

    //create
    @PostMapping
    public Tarea crear(@RequestBody Tarea tarea){
        return servicio.crearTarea(tarea);
    }

    //readAll
    @GetMapping
    public List<Tarea>  leerTodas(){
        return servicio.leerTareas();
    }

    @PatchMapping("/{id}")
    //me faltaba llamar a la respuesta q tenia el body, x ende sii encontraba la tarea pero nunca la actualizaba
    public Tarea editar(@PathVariable Long id,@RequestBody Tarea tarea){
        System.out.println("Body recibido: " + tarea.getCumplido());

        return servicio.editarTarea(tarea);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id){
        servicio.borrarTarea(id);
    }


}

