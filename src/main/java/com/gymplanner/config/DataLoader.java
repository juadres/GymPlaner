package com.gymplanner.config;

import com.gymplanner.model.RutinaPredefinida;
import com.gymplanner.repository.RutinaPredefinidaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private RutinaPredefinidaRepository rutinaPredefinidaRepository;

    @Override
    public void run(String... args) throws Exception {
        cargarRutinasPredefinidas();
    }

    private void cargarRutinasPredefinidas() {
        // Verificar si ya existen rutinas
        long rutinasExistentes = rutinaPredefinidaRepository.count();
        if (rutinasExistentes > 0) {
            System.out.println("✅ Ya existen " + rutinasExistentes + " rutinas predefinidas en la base de datos");
            return;
        }

        System.out.println("📍📍📍 Cargando rutinas predefinidas automáticamente...");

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

        // Guardar todas las rutinas
        rutinaPredefinidaRepository.saveAll(Arrays.asList(p1, p2, p3, i1, i2, i3, a1, a2, a3));

        System.out.println("✅✅✅ 9 rutinas predefinidas cargadas exitosamente en la base de datos");
    }
}