package com.gymplanner.repository;

import com.gymplanner.model.RutinaPredefinida;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RutinaPredefinidaRepository extends JpaRepository<RutinaPredefinida, Long> {
    List<RutinaPredefinida> findByNivel(String nivel);
}