package com.gymplanner.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "progreso_usuarios")
public class ProgresoUsuario {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;
    
    @Column(nullable = false)
    private LocalDate fechaRegistro;
    
    // Mediciones básicas (para integración con calculadora)
    @DecimalMin(value = "30.0", message = "El peso debe ser mayor a 30kg")
    private Double peso; // en kg
    
    @DecimalMin(value = "1.0", message = "La altura debe ser mayor a 1.0m")
    private Double altura; // en metros
    
    // Otras medidas (opcionales - para registro manual)
    private Double porcentajeGrasa;
    private Double masaMuscular;
    private Double pecho;
    private Double cintura;
    private Double cadera;
    private Double brazoIzquierdo;
    private Double brazoDerecho;
    private Double piernaIzquierda;
    private Double piernaDerecha;
    
    private String observaciones;
    
    @Column(name = "creado_en")
    private LocalDateTime creadoEn;
    
    // Constructores
    public ProgresoUsuario() {
        this.creadoEn = LocalDateTime.now();
        this.fechaRegistro = LocalDate.now();
    }
    
    public ProgresoUsuario(Usuario usuario) {
        this();
        this.usuario = usuario;
    }
    
    // Getters y Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    
    public LocalDate getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(LocalDate fechaRegistro) { this.fechaRegistro = fechaRegistro; }
    
    public Double getPeso() { return peso; }
    public void setPeso(Double peso) { this.peso = peso; }
    
    public Double getAltura() { return altura; }
    public void setAltura(Double altura) { this.altura = altura; }
    
    public Double getPorcentajeGrasa() { return porcentajeGrasa; }
    public void setPorcentajeGrasa(Double porcentajeGrasa) { this.porcentajeGrasa = porcentajeGrasa; }
    
    public Double getMasaMuscular() { return masaMuscular; }
    public void setMasaMuscular(Double masaMuscular) { this.masaMuscular = masaMuscular; }
    
    public Double getPecho() { return pecho; }
    public void setPecho(Double pecho) { this.pecho = pecho; }
    
    public Double getCintura() { return cintura; }
    public void setCintura(Double cintura) { this.cintura = cintura; }
    
    public Double getCadera() { return cadera; }
    public void setCadera(Double cadera) { this.cadera = cadera; }
    
    public Double getBrazoIzquierdo() { return brazoIzquierdo; }
    public void setBrazoIzquierdo(Double brazoIzquierdo) { this.brazoIzquierdo = brazoIzquierdo; }
    
    public Double getBrazoDerecho() { return brazoDerecho; }
    public void setBrazoDerecho(Double brazoDerecho) { this.brazoDerecho = brazoDerecho; }
    
    public Double getPiernaIzquierda() { return piernaIzquierda; }
    public void setPiernaIzquierda(Double piernaIzquierda) { this.piernaIzquierda = piernaIzquierda; }
    
    public Double getPiernaDerecha() { return piernaDerecha; }
    public void setPiernaDerecha(Double piernaDerecha) { this.piernaDerecha = piernaDerecha; }
    
    public String getObservaciones() { return observaciones; }
    public void setObservaciones(String observaciones) { this.observaciones = observaciones; }
    
    public LocalDateTime getCreadoEn() { return creadoEn; }
    public void setCreadoEn(LocalDateTime creadoEn) { this.creadoEn = creadoEn; }
}