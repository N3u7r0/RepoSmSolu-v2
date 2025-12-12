package com.example.demo.service;


import com.example.demo.entity.Tarea;
import com.example.demo.repository.TareaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor //no falta crear el constructor
public class TareaService {
    private final TareaRepository tareaRepositoryJpa;

    //Crear

    public Tarea crearTarea(Tarea tarea){
        return tareaRepositoryJpa.save(tarea);
    }

    //leerTareas
    public List<Tarea> leerTareas(){
        return tareaRepositoryJpa.findAll();
    }

    //leerUnaTarea
    Tarea leerUnaTarea(Long id){
        return tareaRepositoryJpa.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    //editarTarea
    public Tarea editarTarea(Tarea tarea){
        //guardo la tarea q busque x id para guardar los datos
        Tarea tareaMemo = leerUnaTarea(tarea.getId());

        //si es diferente de null guarda lo q tiene el memo, si no actualiza lo que entro del body
        if (tarea.getId() != null) {
            tareaMemo.setId(tarea.getId());
        }
        if (tarea.getTarea() != null) {
            tareaMemo.setTarea(tarea.getTarea());
        }
        if (tarea.getCumplido() != null) {
            tareaMemo.setCumplido(tarea.getCumplido());
        }

        return tareaRepositoryJpa.save(tareaMemo);

    }

    //borrarTarea
    public void borrarTarea(Long id){
        tareaRepositoryJpa.deleteById(id);
    }
}
