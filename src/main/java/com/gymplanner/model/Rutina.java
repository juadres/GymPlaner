package com.gymplanner.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties; // ✅ IMPORTANTE

@Entity
@Table(name = "rutinas")
public class Rutina {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, length = 100)
    private String nombre;
    
    @Column(length = 500)
    private String descripcion;
    
    @Column(name = "duracion_minutos")
    private Integer duracionMinutos;
    
    @Column(name = "dias_semana")
    private Integer diasSemana;
    
    @Column(name = "creado_en")
    private LocalDateTime creadoEn;
    
    // ✅ RELACIÓN CON USUARIO - EVITAR RECURSIVIDAD
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id")
    @JsonIgnoreProperties({"rutinas", "password", "creadoEn"}) // ✅ IGNORAR PROPIEDADES QUE CAUSAN RECURSIVIDAD
    private Usuario usuario;
    
    @Column(name = "tipo", length = 20)
    private String tipo = "PERSONALIZADA";
    
    @Column(name = "rutina_predefinida_id")
    private Long rutinaPredefinidaId;
    
    @Column(length = 2000)
    private String ejercicios;
    
    // Constructor vacío
    public Rutina() {
        this.creadoEn = LocalDateTime.now();
        this.tipo = "PERSONALIZADA";
    }
    
    // Constructor con parámetros
    public Rutina(String nombre, String descripcion, Integer duracionMinutos, Integer diasSemana) {
        this();
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.duracionMinutos = duracionMinutos;
        this.diasSemana = diasSemana;
    }
    
    // GETTERS Y SETTERS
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
    
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    
    public String getTipo() { return tipo; }
    public void setTipo(String tipo) { this.tipo = tipo; }
    
    public Long getRutinaPredefinidaId() { return rutinaPredefinidaId; }
    public void setRutinaPredefinidaId(Long rutinaPredefinidaId) { this.rutinaPredefinidaId = rutinaPredefinidaId; }
    
    public String getEjercicios() { return ejercicios; }
    public void setEjercicios(String ejercicios) { this.ejercicios = ejercicios; }
    
    @Override
    public String toString() {
        return "Rutina{" +
                "id=" + id +
                ", nombre='" + nombre + '\'' +
                ", descripcion='" + descripcion + '\'' +
                ", duracionMinutos=" + duracionMinutos +
                ", diasSemana=" + diasSemana +
                ", tipo='" + tipo + '\'' +
                ", creadoEn=" + creadoEn +
                ", usuario=" + (usuario != null ? usuario.getId() : "null") +
                '}';
    }
}