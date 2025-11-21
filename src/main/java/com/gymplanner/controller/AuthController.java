package com.gymplanner.controller;

import com.gymplanner.dto.LoginRequest;
import com.gymplanner.dto.RegistroRequest;
import com.gymplanner.model.Usuario;
import com.gymplanner.repository.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:8080")
public class AuthController {
    
    @Autowired
    private UsuarioRepository usuarioRepository;
    
    // Patrones de validación avanzados
    private static final Pattern EMAIL_PATTERN = 
        Pattern.compile("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
    
    private static final Pattern NAME_PATTERN = 
        Pattern.compile("^(?!.*(.)\\1{2,})[A-Za-zÁÉÍÓÚáéíóúÑñ\\s]{2,50}$");
    
    private static final Pattern PASSWORD_PATTERN = 
        Pattern.compile("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).*$");
    
    // Lista de nombres no válidos o sin sentido
    private static final String[] INVALID_NAMES = {
        "jiji", "jojo", "papa", "mama", "aaaa", "bbbb", "cccc", "dddd", "eeee",
        "ffff", "gggg", "hhhh", "iiii", "jjjj", "kkkk", "llll", "mmmm", "nnnn",
        "oooo", "pppp", "qqqq", "rrrr", "ssss", "tttt", "uuuu", "vvvv", "wwww",
        "xxxx", "yyyy", "zzzz", "test", "admin", "user", "usuario", "nombre",
        "abcde", "qwert", "asdfg", "zxcvb", "12345", "00000", "11111", "22222"
    };
    
    // Método simple para encriptar contraseñas
    private String encriptarPassword(String password) {
        return Integer.toHexString(password.hashCode());
    }
    
    // Método para verificar password
    private boolean verificarPassword(String password, String passwordEncriptado) {
        return encriptarPassword(password).equals(passwordEncriptado);
    }
    
    // ✅ VALIDACIÓN AVANZADA DE NOMBRE
    private boolean esNombreValido(String nombre) {
        if (nombre == null || nombre.trim().isEmpty()) {
            return false;
        }
        
        // Verificar patrón básico
        if (!NAME_PATTERN.matcher(nombre).matches()) {
            return false;
        }
        
        // Verificar que no sea un nombre repetitivo o sin sentido
        String nombreLower = nombre.toLowerCase().trim();
        
        // Verificar contra lista de nombres no válidos
        for (String invalidName : INVALID_NAMES) {
            if (nombreLower.equals(invalidName)) {
                return false;
            }
        }
        
        // Verificar que tenga al menos 2 caracteres diferentes
        if (nombreLower.chars().distinct().count() < 2) {
            return false;
        }
        
        // Verificar que no tenga más de 2 espacios consecutivos
        if (nombre.contains("   ")) {
            return false;
        }
        
        // Verificar que no sea solo números
        if (nombre.matches(".*\\d.*")) {
            return false;
        }
        
        return true;
    }
    
    // ✅ VALIDACIÓN AVANZADA DE EMAIL
    private boolean esEmailValido(String email) {
        if (email == null || email.trim().isEmpty()) {
            return false;
        }
        
        // Verificar patrón internacional
        if (!EMAIL_PATTERN.matcher(email).matches()) {
            return false;
        }
        
        // Verificar que no tenga caracteres sospechosos
        if (email.contains("..") || email.contains("--") || email.contains("__")) {
            return false;
        }
        
        // Verificar longitud razonable
        if (email.length() > 100) {
            return false;
        }
        
        return true;
    }
    
    @PostMapping("/registro")
    public ResponseEntity<?> registrarUsuario(@Valid @RequestBody RegistroRequest request, 
                                             BindingResult bindingResult) {
        try {
            Map<String, String> errores = new HashMap<>();
            
            // Validaciones de Spring
            if (bindingResult.hasErrors()) {
                for (FieldError error : bindingResult.getFieldErrors()) {
                    errores.put(error.getField(), error.getDefaultMessage());
                }
                return ResponseEntity.badRequest().body(Map.of("error", "Datos inválidos", "detalles", errores));
            }
            
            // ✅ VALIDACIÓN AVANZADA DE NOMBRE
            if (!esNombreValido(request.getNombre())) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Nombre no válido",
                    "detalles", "El nombre contiene caracteres no permitidos, es repetitivo o no tiene sentido"
                ));
            }
            
            // ✅ VALIDACIÓN AVANZADA DE EMAIL
            if (!esEmailValido(request.getEmail())) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Email no válido",
                    "detalles", "El email no cumple con el formato internacional estándar"
                ));
            }
            
            // ✅ VALIDACIÓN DE CONTRASEÑA
            if (!PASSWORD_PATTERN.matcher(request.getPassword()).matches()) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Contraseña débil",
                    "detalles", "La contraseña debe contener al menos una mayúscula, una minúscula y un número"
                ));
            }
            
            // Verificar si el email ya existe
            if (usuarioRepository.existsByEmail(request.getEmail())) {
                return ResponseEntity.badRequest().body(Map.of("error", "El email ya está registrado"));
            }
            
            // Crear nuevo usuario
            Usuario usuario = new Usuario();
            usuario.setNombre(request.getNombre().trim());
            usuario.setEmail(request.getEmail().toLowerCase().trim());
            usuario.setPassword(encriptarPassword(request.getPassword()));
            
            usuarioRepository.save(usuario);
            
            Map<String, Object> response = new HashMap<>();
            response.put("mensaje", "Usuario registrado exitosamente");
            response.put("usuarioId", usuario.getId());
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error al registrar usuario: " + e.getMessage()));
        }
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> loginUsuario(@Valid @RequestBody LoginRequest request, 
                                         BindingResult bindingResult) {
        try {
            Map<String, String> errores = new HashMap<>();
            
            // Validaciones de Spring
            if (bindingResult.hasErrors()) {
                for (FieldError error : bindingResult.getFieldErrors()) {
                    errores.put(error.getField(), error.getDefaultMessage());
                }
                return ResponseEntity.badRequest().body(Map.of("error", "Datos inválidos", "detalles", errores));
            }
            
            // ✅ VALIDACIÓN AVANZADA DE EMAIL
            if (!esEmailValido(request.getEmail())) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Email no válido",
                    "detalles", "El email no cumple con el formato internacional estándar"
                ));
            }
            
            Optional<Usuario> usuarioOpt = usuarioRepository.findByEmail(request.getEmail().toLowerCase().trim());
            
            if (usuarioOpt.isEmpty() || !verificarPassword(request.getPassword(), usuarioOpt.get().getPassword())) {
                return ResponseEntity.badRequest().body(Map.of("error", "Credenciales inválidas"));
            }
            
            Usuario usuario = usuarioOpt.get();
            
            Map<String, Object> response = new HashMap<>();
            response.put("mensaje", "Login exitoso");
            response.put("usuario", Map.of(
                "id", usuario.getId(),
                "nombre", usuario.getNombre(),
                "email", usuario.getEmail()
            ));
            
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error en el login: " + e.getMessage()));
        }
    }
}