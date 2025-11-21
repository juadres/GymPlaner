package com.gymplanner.repository;

import com.gymplanner.model.ProgresoUsuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProgresoUsuarioRepository extends JpaRepository<ProgresoUsuario, Long> {
    
    List<ProgresoUsuario> findByUsuarioIdOrderByFechaRegistroDesc(Long usuarioId);
    
    Optional<ProgresoUsuario> findByUsuarioIdAndFechaRegistro(Long usuarioId, LocalDate fechaRegistro);
    
    Optional<ProgresoUsuario> findFirstByUsuarioIdOrderByFechaRegistroDesc(Long usuarioId);
    
    boolean existsByUsuarioIdAndFechaRegistro(Long usuarioId, LocalDate fechaRegistro);
}