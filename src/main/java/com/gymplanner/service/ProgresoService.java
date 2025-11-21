package com.gymplanner.service;

import com.gymplanner.model.ProgresoUsuario;
import com.gymplanner.model.Usuario;
import com.gymplanner.repository.ProgresoUsuarioRepository;
import com.gymplanner.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ProgresoService {
    
    @Autowired
    private ProgresoUsuarioRepository progresoRepository;
    
    @Autowired
    private UsuarioRepository usuarioRepository;
    
    public ProgresoUsuario registrarProgreso(Long usuarioId, ProgresoUsuario progreso) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findById(usuarioId);
        if (usuarioOpt.isEmpty()) {
            throw new RuntimeException("Usuario no encontrado");
        }
        
        // Si no tiene fecha, usar la actual
        if (progreso.getFechaRegistro() == null) {
            progreso.setFechaRegistro(LocalDate.now());
        }
        
        progreso.setUsuario(usuarioOpt.get());
        return progresoRepository.save(progreso);
    }
    
    public List<ProgresoUsuario> obtenerProgresoUsuario(Long usuarioId) {
        return progresoRepository.findByUsuarioIdOrderByFechaRegistroDesc(usuarioId);
    }
    
    public Optional<ProgresoUsuario> obtenerProgresoReciente(Long usuarioId) {
        return progresoRepository.findFirstByUsuarioIdOrderByFechaRegistroDesc(usuarioId);
    }
    
    public void eliminarProgreso(Long progresoId) {
        if (!progresoRepository.existsById(progresoId)) {
            throw new RuntimeException("Registro de progreso no encontrado");
        }
        progresoRepository.deleteById(progresoId);
    }
}