package com.gymplanner.dto;

import java.time.LocalDateTime;

public class RutinaDTO {
    private Long id;
    private String nombre;
    private String descripcion;
    private Integer duracionMinutos;
    private Integer diasSemana;
    private LocalDateTime creadoEn;
    private String tipo;
    private Long rutinaPredefinidaId;
    private String ejercicios;
    
    // Constructor vacío
    public RutinaDTO() {}
    
    // Constructor que acepta una entidad Rutina
    public RutinaDTO(com.gymplanner.model.Rutina rutina) {
        this.id = rutina.getId();
        this.nombre = rutina.getNombre();
        this.descripcion = rutina.getDescripcion();
        this.duracionMinutos = rutina.getDuracionMinutos();
        this.diasSemana = rutina.getDiasSemana();
        this.creadoEn = rutina.getCreadoEn();
        this.tipo = rutina.getTipo();
        this.rutinaPredefinidaId = rutina.getRutinaPredefinidaId();
        this.ejercicios = rutina.getEjercicios();
    }
    
    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    
    public Integer getDuracionMinutos() { return duracionMinutos; }
    public void setDuracionMinutos(Integer duracionMinutos) { this.duracionMinutos = duracionMinutos; }
    
    public Integer getDiasSemana() { return diasSemana; }
    public void setDiasSemana(Integer diasSemana) { this.diasSemana = diasSemana; }
    
    public LocalDateTime getCreadoEn() { return creadoEn; }
    public void setCreadoEn(LocalDateTime creadoEn) { this.creadoEn = creadoEn; }
    
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    
    public Long getRutinaPredefinidaId() { return rutinaPredefinidaId; }
    public void setRutinaPredefinidaId(Long rutinaPredefinidaId) { this.rutinaPredefinidaId = rutinaPredefinidaId; }
    
    public String getEjercicios() { return ejercicios; }
    public void setEjercicios(String ejercicios) { this.ejercicios = ejercicios; }
    
    @Override
    public String toString() {
        return "RutinaDTO{" +
                "id=" + id +
                ", nombre='" + nombre + '\'' +
                ", descripcion='" + descripcion + '\'' +
                ", duracionMinutos=" + duracionMinutos +
                ", diasSemana=" + diasSemana +
                ", tipo='" + tipo + '\'' +
                '}';
    }
}