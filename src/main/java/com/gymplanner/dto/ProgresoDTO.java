package com.gymplanner.dto;

import java.time.LocalDate;

public class ProgresoDTO {
    private Long id;
    private LocalDate fechaRegistro;
    private Double peso;
    private Double altura;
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
    
    // Constructores
    public ProgresoDTO() {}
    
    public ProgresoDTO(com.gymplanner.model.ProgresoUsuario progreso) {
        this.id = progreso.getId();
        this.fechaRegistro = progreso.getFechaRegistro();
        this.peso = progreso.getPeso();
        this.altura = progreso.getAltura();
        this.porcentajeGrasa = progreso.getPorcentajeGrasa();
        this.masaMuscular = progreso.getMasaMuscular();
        this.pecho = progreso.getPecho();
        this.cintura = progreso.getCintura();
        this.cadera = progreso.getCadera();
        this.brazoIzquierdo = progreso.getBrazoIzquierdo();
        this.brazoDerecho = progreso.getBrazoDerecho();
        this.piernaIzquierda = progreso.getPiernaIzquierda();
        this.piernaDerecha = progreso.getPiernaDerecha();
        this.observaciones = progreso.getObservaciones();
    }
    
    // Getters y Setters (genera automáticamente o copia del código anterior)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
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
}