package com.finantrack.api.repository;

import com.finantrack.api.model.Categoria;
import com.finantrack.api.model.TipoTransacao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    List<Categoria> findByTipoAndAtivaTrue(TipoTransacao tipo);

    boolean existsByNomeIgnoreCaseAndTipo(String nome, TipoTransacao tipo);
}