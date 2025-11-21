package com.gymplanner.repository;

import com.gymplanner.model.Rutina;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RutinaRepository extends JpaRepository<Rutina, Long> {
    
    List<Rutina> findByUsuarioId(Long usuarioId);
    
    boolean existsByIdAndUsuarioId(Long id, Long usuarioId);
    
    // Verificar si ya existe una rutina predefinida para este usuario
    boolean existsByUsuarioIdAndRutinaPredefinidaId(Long usuarioId, Long rutinaPredefinidaId);
    
    // Buscar rutina por usuario y rutina predefinida
    Optional<Rutina> findByUsuarioIdAndRutinaPredefinidaId(Long usuarioId, Long rutinaPredefinidaId);
}