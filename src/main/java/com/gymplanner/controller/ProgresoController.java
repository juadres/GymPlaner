package com.gymplanner.controller;

import com.gymplanner.dto.ProgresoDTO;
import com.gymplanner.model.ProgresoUsuario;
import com.gymplanner.service.ProgresoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/progreso")
@CrossOrigin(origins = "http://localhost:8080")
public class ProgresoController {
    
    @Autowired
    private ProgresoService progresoService;
    
    @PostMapping
    public ResponseEntity<?> registrarProgreso(@RequestBody ProgresoUsuario progreso, 
                                              @RequestHeader("userId") Long usuarioId) {
        try {
            ProgresoUsuario progresoGuardado = progresoService.registrarProgreso(usuarioId, progreso);
            ProgresoDTO progresoDTO = new ProgresoDTO(progresoGuardado);
            return ResponseEntity.ok(progresoDTO);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping
    public ResponseEntity<?> obtenerProgresoUsuario(@RequestHeader("userId") Long usuarioId) {
        try {
            List<ProgresoUsuario> progreso = progresoService.obtenerProgresoUsuario(usuarioId);
            List<ProgresoDTO> progresoDTO = progreso.stream()
                    .map(ProgresoDTO::new)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(progresoDTO);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error al cargar el progreso: " + e.getMessage()));
        }
    }
    
    @GetMapping("/reciente")
    public ResponseEntity<?> obtenerProgresoReciente(@RequestHeader("userId") Long usuarioId) {
        try {
            var progresoOpt = progresoService.obtenerProgresoReciente(usuarioId);
            if (progresoOpt.isPresent()) {
                ProgresoDTO progresoDTO = new ProgresoDTO(progresoOpt.get());
                return ResponseEntity.ok(progresoDTO);
            } else {
                return ResponseEntity.ok().body(Map.of("mensaje", "No hay registros de progreso"));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error al cargar el progreso reciente: " + e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProgreso(@PathVariable Long id, 
                                             @RequestHeader("userId") Long usuarioId) {
        try {
            progresoService.eliminarProgreso(id);
            return ResponseEntity.ok().body(Map.of("mensaje", "Registro de progreso eliminado correctamente"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}