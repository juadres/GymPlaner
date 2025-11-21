package com.gymplanner.controller;

import com.gymplanner.model.ProgresoUsuario;
import com.gymplanner.service.ProgresoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/calculadora")
public class CalculadoraController {
    
    @Autowired
    private ProgresoService progresoService; // ← NUEVO
    
    @PostMapping("/imc")
    public Map<String, Object> calcularIMC(@RequestBody Map<String, Object> datos,
                                          @RequestHeader(value = "userId", required = false) Long usuarioId) { // ← NUEVO parámetro opcional
        try {
            double peso = Double.parseDouble(datos.get("peso").toString());
            double altura = Double.parseDouble(datos.get("altura").toString());
            
            // Calcular IMC
            double imc = peso / (altura * altura);
            
            // Determinar categoría
            String categoria = determinarCategoriaIMC(imc);
            String recomendacion = generarRecomendacion(categoria);
            
            Map<String, Object> resultado = new HashMap<>();
            resultado.put("imc", Math.round(imc * 100.0) / 100.0);
            resultado.put("categoria", categoria);
            resultado.put("recomendacion", recomendacion);
            
            // ✅ NUEVO: Guardar en progreso si hay usuario autenticado
            boolean guardadoEnProgreso = false;
            if (usuarioId != null) {
                try {
                    ProgresoUsuario progreso = new ProgresoUsuario();
                    progreso.setPeso(peso);
                    progreso.setAltura(altura);
                    progresoService.registrarProgreso(usuarioId, progreso);
                    guardadoEnProgreso = true;
                } catch (Exception e) {
                    System.out.println("⚠️ No se pudo guardar en progreso: " + e.getMessage());
                    // No falla la calculadora si hay error en progreso
                }
            }
            
            resultado.put("guardadoEnProgreso", guardadoEnProgreso); // ← NUEVO
            
            return resultado;
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Datos inválidos: " + e.getMessage());
            return error;
        }
    }
    
    private String determinarCategoriaIMC(double imc) {
        if (imc < 18.5) return "Bajo peso";
        if (imc < 24.9) return "Peso normal";
        if (imc < 29.9) return "Sobrepeso";
        if (imc < 34.9) return "Obesidad grado I";
        if (imc < 39.9) return "Obesidad grado II";
        return "Obesidad grado III";
    }
    
    private String generarRecomendacion(String categoria) {
        switch (categoria) {
            case "Bajo peso":
                return "Consulta con un nutricionista para ganar peso de forma saludable. Enfócate en ejercicios de fuerza.";
            case "Peso normal":
                return "¡Excelente! Mantén tus hábitos saludables. Puedes enfocarte en tus objetivos específicos (fuerza, resistencia, etc.).";
            case "Sobrepeso":
                return "Combina ejercicio cardiovascular con entrenamiento de fuerza. Consulta con un nutricionista para un plan alimenticio.";
            case "Obesidad grado I":
                return "Recomendamos consultar con médico y nutricionista. Comienza con ejercicios de bajo impacto como caminar o nadar.";
            case "Obesidad grado II":
                return "Consulta con profesionales de la salud. Ejercicios supervisados y plan nutricional personalizado son esenciales.";
            case "Obesidad grado III":
                return "Atención médica especializada requerida. Ejercicio debe ser supervisado por profesionales.";
            default:
                return "Consulta con un profesional de la salud para evaluación personalizada.";
        }
    }
}