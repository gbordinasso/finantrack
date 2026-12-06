package com.finantrack.api.repository;

import com.finantrack.api.dto.TotalPorCategoria;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.model.Transacao;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TransacaoRepository extends JpaRepository<Transacao, Long> {

    Optional<Transacao> findByIdAndUsuarioId(Long id, Long usuarioId);

    List<Transacao> findByUsuarioEmailOrderByDataDescIdDesc(String email);

    Optional<Transacao> findByIdAndUsuarioEmail(Long id, String email);

    boolean existsByCategoriaId(Long categoriaId);

    @Query("""
            SELECT t FROM Transacao t
            JOIN FETCH t.categoria
            WHERE t.usuario.email = :email
              AND (:tipo IS NULL OR t.tipo = :tipo)
              AND (:dataInicial IS NULL OR t.data >= :dataInicial)
              AND (:dataFinal IS NULL OR t.data <= :dataFinal)
            ORDER BY t.data DESC, t.id DESC
            """)
    List<Transacao> filtrar(@Param("email") String email,
                            @Param("tipo") TipoTransacao tipo,
                            @Param("dataInicial") LocalDate dataInicial,
                            @Param("dataFinal") LocalDate dataFinal);

    @Query("""
            SELECT COALESCE(SUM(t.valor), 0) FROM Transacao t
            WHERE t.usuario.email = :email
              AND t.tipo = :tipo
              AND (:dataInicial IS NULL OR t.data >= :dataInicial)
              AND (:dataFinal IS NULL OR t.data <= :dataFinal)
            """)
    BigDecimal somarPorTipo(@Param("email") String email,
                            @Param("tipo") TipoTransacao tipo,
                            @Param("dataInicial") LocalDate dataInicial,
                            @Param("dataFinal") LocalDate dataFinal);

    @Query("""
            SELECT COUNT(t) FROM Transacao t
            WHERE t.usuario.email = :email
              AND (:dataInicial IS NULL OR t.data >= :dataInicial)
              AND (:dataFinal IS NULL OR t.data <= :dataFinal)
            """)
    long contar(@Param("email") String email,
                @Param("dataInicial") LocalDate dataInicial,
                @Param("dataFinal") LocalDate dataFinal);

    @Query("""
            SELECT new com.finantrack.api.dto.TotalPorCategoria(t.categoria.id, SUM(t.valor))
            FROM Transacao t
            WHERE t.usuario.email = :email
              AND t.tipo = :tipo
              AND t.data >= :inicio
              AND t.data <= :fim
            GROUP BY t.categoria.id
            """)
    List<TotalPorCategoria> somarPorCategoria(@Param("email") String email,
                                              @Param("tipo") TipoTransacao tipo,
                                              @Param("inicio") LocalDate inicio,
                                              @Param("fim") LocalDate fim);

    @Query("""
            SELECT t FROM Transacao t
            JOIN FETCH t.categoria
            WHERE t.usuario.email = :email
            ORDER BY t.data DESC, t.id DESC
            """)
    List<Transacao> buscarRecentes(@Param("email") String email, Pageable pageable);
}