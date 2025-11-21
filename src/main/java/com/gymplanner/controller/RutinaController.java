package com.gymplanner.controller;

import com.gymplanner.model.Rutina;
import com.gymplanner.model.RutinaPredefinida;
import com.gymplanner.model.Usuario;
import com.gymplanner.dto.RutinaDTO; // ✅ IMPORTANTE: Agregar esta importación
import com.gymplanner.repository.RutinaRepository;
import com.gymplanner.repository.RutinaPredefinidaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors; // ✅ IMPORTANTE: Agregar esta importación

@RestController
@RequestMapping("/api/rutinas")
@CrossOrigin(origins = "http://localhost:8080") 
public class RutinaController {
    
    @Autowired
    private RutinaRepository rutinaRepository;
    
    @Autowired
    private RutinaPredefinidaRepository rutinaPredefinidaRepository;
    
    // CREATE - Crear rutina desde predefinida (ACTUALIZADO CON VERIFICACIÓN DE DUPLICADOS)
@PostMapping("/desde-predefinida/{predefinidaId}")
public ResponseEntity<?> crearRutinaDesdePredefinida(@PathVariable Long predefinidaId, 
                                                    @RequestHeader("userId") Long usuarioId) {
    try {
        System.out.println("📍📍📍 Creando rutina desde predefinida ID: " + predefinidaId + " para usuario: " + usuarioId);
        
        // ✅ VERIFICAR PRIMERO SI EL USUARIO YA TIENE ESTA RUTINA PREDEFINIDA
        boolean yaExiste = rutinaRepository.existsByUsuarioIdAndRutinaPredefinidaId(usuarioId, predefinidaId);
        if (yaExiste) {
            System.out.println("⚠️ El usuario ya tiene esta rutina predefinida. No se creará duplicado.");
            return ResponseEntity.badRequest().body(Map.of("error", "Ya tienes esta rutina en tu colección"));
        }
        
        Optional<RutinaPredefinida> predefinidaOpt = rutinaPredefinidaRepository.findById(predefinidaId);
        
        if (predefinidaOpt.isEmpty()) {
            System.out.println("❌ Rutina predefinida no encontrada: " + predefinidaId);
            return ResponseEntity.badRequest().body(Map.of("error", "Rutina predefinida no encontrada"));
        }
        
        RutinaPredefinida predefinida = predefinidaOpt.get();
        System.out.println("✅ Rutina predefinida encontrada: " + predefinida.getNombre());
        
        // Crear nueva rutina basada en la predefinida REAL
        Rutina rutina = new Rutina();
        rutina.setNombre(predefinida.getNombre());
        rutina.setDescripcion(predefinida.getDescripcion());
        rutina.setDuracionMinutos(predefinida.getDuracionMinutos());
        rutina.setDiasSemana(predefinida.getDiasSemana());
        rutina.setEjercicios(predefinida.getEjercicios());
        rutina.setTipo("PREDEFINIDA");
        rutina.setRutinaPredefinidaId(predefinidaId);
        
        // Asignar usuario
        Usuario usuario = new Usuario();
        usuario.setId(usuarioId);
        rutina.setUsuario(usuario);
        
        Rutina rutinaGuardada = rutinaRepository.save(rutina);
        System.out.println("✅✅✅ Rutina creada exitosamente. ID: " + rutinaGuardada.getId() + ", Nombre: " + rutinaGuardada.getNombre());
        
        // ✅ DEVOLVER DTO EN LUGAR DE LA ENTIDAD
        RutinaDTO rutinaDTO = new RutinaDTO(rutinaGuardada);
        return ResponseEntity.ok(rutinaDTO);
        
    } catch (Exception e) {
        System.out.println("❌❌❌ Error al crear rutina: " + e.getMessage());
        e.printStackTrace();
        return ResponseEntity.badRequest().body(Map.of("error", "Error al crear rutina: " + e.getMessage()));
    }
}
    
    // READ - Obtener todas las rutinas DEL USUARIO ACTUAL (ACTUALIZADO CON DTO)
    @GetMapping
    public ResponseEntity<?> obtenerRutinasUsuario(@RequestHeader("userId") Long usuarioId) {
        try {
            System.out.println("📍 Obteniendo rutinas para usuario: " + usuarioId);
            List<Rutina> rutinas = rutinaRepository.findByUsuarioId(usuarioId);
            System.out.println("📍 Rutinas encontradas: " + rutinas.size());
            
            // ✅ CONVERTIR A DTOS PARA EVITAR PROBLEMAS DE SERIALIZACIÓN
            List<RutinaDTO> rutinasDTO = rutinas.stream()
                    .map(RutinaDTO::new)
                    .collect(Collectors.toList());
            
            // Log para debugging
            for (RutinaDTO rutina : rutinasDTO) {
                System.out.println("📍 Rutina DTO: " + rutina.getNombre() + " (ID: " + rutina.getId() + ")");
            }
            
            return ResponseEntity.ok(rutinasDTO);
            
        } catch (Exception e) {
            System.out.println("❌ Error en obtenerRutinasUsuario: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("error", "Error al cargar rutinas: " + e.getMessage()));
        }
    }
    
    // DELETE - Eliminar rutina
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarRutina(@PathVariable Long id, @RequestHeader("userId") Long usuarioId) {
        try {
            Optional<Rutina> rutinaOpt = rutinaRepository.findById(id);
            
            if (rutinaOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Rutina no encontrada"));
            }
            
            Rutina rutina = rutinaOpt.get();
            
            // Verificar que la rutina pertenece al usuario
            if (rutina.getUsuario() == null || !rutina.getUsuario().getId().equals(usuarioId)) {
                return ResponseEntity.badRequest().body(Map.of("error", "No tienes permisos para eliminar esta rutina"));
            }
            
            rutinaRepository.delete(rutina);
            return ResponseEntity.ok().body(Map.of("mensaje", "Rutina eliminada correctamente"));
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error al eliminar rutina: " + e.getMessage()));
        }
    }
    
    // UPDATE - Actualizar rutina
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarRutina(@PathVariable Long id, 
                                             @RequestBody Rutina rutinaActualizada,
                                             @RequestHeader("userId") Long usuarioId) {
        try {
            Optional<Rutina> rutinaOpt = rutinaRepository.findById(id);
            
            if (rutinaOpt.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Rutina no encontrada"));
            }
            
            Rutina rutina = rutinaOpt.get();
            
            // Verificar que la rutina pertenece al usuario
            if (rutina.getUsuario() == null || !rutina.getUsuario().getId().equals(usuarioId)) {
                return ResponseEntity.badRequest().body(Map.of("error", "No tienes permisos para actualizar esta rutina"));
            }
            
            // Actualizar campos
            if (rutinaActualizada.getNombre() != null) {
                rutina.setNombre(rutinaActualizada.getNombre());
            }
            if (rutinaActualizada.getDescripcion() != null) {
                rutina.setDescripcion(rutinaActualizada.getDescripcion());
            }
            if (rutinaActualizada.getDuracionMinutos() != null) {
                rutina.setDuracionMinutos(rutinaActualizada.getDuracionMinutos());
            }
            if (rutinaActualizada.getDiasSemana() != null) {
                rutina.setDiasSemana(rutinaActualizada.getDiasSemana());
            }
            if (rutinaActualizada.getEjercicios() != null) {
                rutina.setEjercicios(rutinaActualizada.getEjercicios());
            }
            
            Rutina rutinaGuardada = rutinaRepository.save(rutina);
            
            // ✅ DEVOLVER DTO EN LUGAR DE LA ENTIDAD
            RutinaDTO rutinaDTO = new RutinaDTO(rutinaGuardada);
            return ResponseEntity.ok(rutinaDTO);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error al actualizar rutina: " + e.getMessage()));
        }
    }
}