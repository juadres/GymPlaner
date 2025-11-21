package com.gymplanner.controller;

import com.gymplanner.model.RutinaPredefinida;
import com.gymplanner.repository.RutinaPredefinidaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rutinas-predefinidas")
public class RutinaPredefinidaController {
    
    @Autowired
    private RutinaPredefinidaRepository rutinaPredefinidaRepository;
    
    @GetMapping
    public List<RutinaPredefinida> obtenerTodasRutinasPredefinidas() {
        return rutinaPredefinidaRepository.findAll();
    }
    
    @GetMapping("/nivel/{nivel}")
    public List<RutinaPredefinida> obtenerRutinasPorNivel(@PathVariable String nivel) {
        return rutinaPredefinidaRepository.findByNivel(nivel.toUpperCase());
    }
    
    @PostMapping("/cargar-ejemplos")
    public ResponseEntity<?> cargarRutinasEjemplo() {
        try {
            // ✅ VERIFICAR SI YA EXISTEN RUTINAS ANTES DE CARGAR
            List<RutinaPredefinida> rutinasExistentes = rutinaPredefinidaRepository.findAll();
            
            if (!rutinasExistentes.isEmpty()) {
                System.out.println("✅ Ya existen " + rutinasExistentes.size() + " rutinas predefinidas");
                return ResponseEntity.ok().body(Map.of(
                    "mensaje", "Ya existen " + rutinasExistentes.size() + " rutinas predefinidas",
                    "rutinasExistentes", rutinasExistentes.size()
                ));
            }
            
            System.out.println("📍 Cargando rutinas de ejemplo...");
            
            // PRINCIPIANTE - 3 rutinas
            RutinaPredefinida p1 = new RutinaPredefinida(
                "Full Body Básico",
                "Rutina completa para principiantes. Enfocada en aprender técnica.",
                "PRINCIPIANTE",
                3,
                45,
                "• Sentadillas: 3x10\n• Press banca: 3x8\n• Remo con barra: 3x10\n• Press militar: 3x8\n• Curl bíceps: 3x12"
            );
            
            RutinaPredefinida p2 = new RutinaPredefinida(
                "A/B Principiante",
                "Alterna entre dos tipos de entrenamiento para variedad.",
                "PRINCIPIANTE", 
                3,
                50,
                "DÍA A:\n• Sentadillas 3x10\n• Press banca 3x8\n• Dominadas 3x6\n\nDÍA B:\n• Peso muerto 3x8\n• Press militar 3x8\n• Jalón al pecho 3x10"
            );
            
            RutinaPredefinida p3 = new RutinaPredefinida(
                "Full Body Fuerza",
                "Enfocada en ganar fuerza base con ejercicios compuestos.",
                "PRINCIPIANTE",
                3,
                55,
                "• Sentadillas: 4x6\n• Press banca: 4x6\n• Peso muerto: 3x5\n• Press militar: 3x8\n• Remo: 3x8"
            );
            
            // INTERMEDIO - 3 rutinas
            RutinaPredefinida i1 = new RutinaPredefinida(
                "Push/Pull/Legs",
                "División clásica para crecimiento muscular equilibrado.",
                "INTERMEDIO",
                4,
                70,
                "PUSH:\n• Press banca 4x8\n• Press militar 3x10\n• Fondos 3x10\n\nPULL:\n• Dominadas 4x8\n• Remo 3x10\n• Curl 3x12\n\nLEGS:\n• Sentadillas 4x8\n• Peso muerto 3x6"
            );
            
            RutinaPredefinida i2 = new RutinaPredefinida(
                "Torso/Pierna",
                "División simple pero efectiva para ganancias consistentes.",
                "INTERMEDIO",
                4,
                65,
                "TORSO:\n• Press banca 4x8\n• Dominadas 4x8\n• Press militar 3x10\n\nPIERNA:\n• Sentadillas 4x8\n• Peso muerto 3x6\n• Femoral 3x10"
            );
            
            RutinaPredefinida i3 = new RutinaPredefinida(
                "Upper/Lower",
                "Alterna entre entrenamiento de torso y piernas.",
                "INTERMEDIO",
                4,
                60,
                "UPPER:\n• Press banca 4x8\n• Remo 4x8\n• Press militar 3x10\n\nLOWER:\n• Sentadillas 4x8\n• Peso muerto 3x6\n• Prensa 3x10"
            );
            
            // AVANZADO - 3 rutinas
            RutinaPredefinida a1 = new RutinaPredefinida(
                "Bro Split",
                "División por grupos musculares para entrenamiento intenso.",
                "AVANZADO",
                5,
                80,
                "PECHO:\n• Press banca 4x6\n• Press inclinado 3x8\n\nESPALDA:\n• Dominadas 4x6\n• Remo 3x8\n\nHOMBROS:\n• Press militar 4x6\n• Laterales 3x12"
            );
            
            RutinaPredefinida a2 = new RutinaPredefinida(
                "Fuerza e Hipertrofia",
                "Combina trabajo de fuerza pesado con volumen.",
                "AVANZADO",
                5,
                85,
                "DÍA 1: Fuerza lower\n• Sentadillas 5x5\n• Peso muerto 3x3\n\nDÍA 2: Fuerza upper\n• Press banca 5x5\n• Dominadas 4x6\n\nDÍA 3-5: Hipertrofia"
            );
            
            RutinaPredefinida a3 = new RutinaPredefinida(
                "Volumen Intenso",
                "Alto volumen para crecimiento muscular máximo.",
                "AVANZADO",
                5,
                90,
                "Cada grupo muscular 2x por semana\n• Ejercicios compuestos + aislados\n• Alto volumen series\n• Descansos cortos"
            );
            
            // ✅ GUARDAR TODAS DE UNA VEZ (más eficiente)
            rutinaPredefinidaRepository.saveAll(Arrays.asList(p1, p2, p3, i1, i2, i3, a1, a2, a3));
            
            System.out.println("✅✅✅ 9 rutinas predefinidas cargadas exitosamente");
            
            return ResponseEntity.ok().body(Map.of("mensaje", "9 rutinas de ejemplo cargadas (3 por nivel)"));
            
        } catch (Exception e) {
            System.out.println("❌❌❌ Error al cargar rutinas: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("error", "Error al cargar rutinas: " + e.getMessage()));
        }
    }
} 