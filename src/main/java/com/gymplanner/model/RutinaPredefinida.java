package com.gymplanner.model;

import jakarta.persistence.*;

@Entity
@Table(name = "rutinas_predefinidas")
public class RutinaPredefinida {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String nombre;
    
    @Column(length = 500)
    private String descripcion;
    
    @Column(nullable = false, length = 20)
    private String nivel; // PRINCIPIANTE, INTERMEDIO, AVANZADO
    
    @Column(name = "dias_semana", nullable = false)
    private Integer diasSemana;
    
    @Column(name = "duracion_minutos")
    private Integer duracionMinutos;
    
    @Column(length = 2000)
    private String ejercicios;
    
    // Constructor vacío
    public RutinaPredefinida() {}
    
    // Constructor con parámetros
    public RutinaPredefinida(String nombre, String descripcion, String nivel, Integer diasSemana, Integer duracionMinutos, String ejercicios) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.nivel = nivel;
        this.diasSemana = diasSemana;
        this.duracionMinutos = duracionMinutos;
        this.ejercicios = ejercicios;
    }
    
    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    
    public String getNivel() { return nivel; }
    public void setNivel(String nivel) { this.nivel = nivel; }
    
    public Integer getDiasSemana() { return diasSemana; }
    public void setDiasSemana(Integer diasSemana) { this.diasSemana = diasSemana; }
    
    public Integer getDuracionMinutos() { return duracionMinutos; }
    public void setDuracionMinutos(Integer duracionMinutos) { this.duracionMinutos = duracionMinutos; }
    
    public String getEjercicios() { return ejercicios; }
    public void setEjercicios(String ejercicios) { this.ejercicios = ejercicios; }
}