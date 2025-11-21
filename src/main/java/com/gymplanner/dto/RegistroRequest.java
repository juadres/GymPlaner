package com.gymplanner.dto;

import jakarta.validation.constraints.*;
import org.hibernate.validator.constraints.Length;

public class RegistroRequest {
    
    @NotBlank(message = "El nombre es obligatorio")
    @Pattern(regexp = "^(?!.*(.)\\1{2,})[A-Za-zÁÉÍÓÚáéíóúÑñ\\s]{2,50}$", 
             message = "El nombre debe contener solo letras y espacios, sin caracteres repetidos excesivos")
    @Length(min = 2, max = 50, message = "El nombre debe tener entre 2 y 50 caracteres")
    private String nombre;
    
    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El formato del email no es válido")
    @Pattern(regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$", 
             message = "El email debe seguir el formato internacional estándar")
    private String email;
    
    @NotBlank(message = "La contraseña es obligatoria")
    @Length(min = 6, message = "La contraseña debe tener al menos 6 caracteres")
    @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).*$", 
             message = "La contraseña debe contener al menos una mayúscula, una minúscula y un número")
    private String password;
    
    // Getters y Setters
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}