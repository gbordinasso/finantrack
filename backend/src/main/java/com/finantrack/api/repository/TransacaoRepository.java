package com.finantrack.api.repository;

import com.finantrack.api.model.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    Optional<Transacao> findByIdAndUsuarioId(Long id, Long usuarioId);

    List<Transacao> findByUsuarioEmailOrderByDataDescIdDesc(String email);

    Optional<Transacao> findByIdAndUsuarioEmail(Long id, String email);

    boolean existsByCategoriaId(Long categoriaId);
}