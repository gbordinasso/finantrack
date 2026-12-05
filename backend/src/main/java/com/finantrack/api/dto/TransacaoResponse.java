package com.finantrack.api.dto;

import com.finantrack.api.model.TipoTransacao;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransacaoResponse(
        Long id,
        String descricao,
        BigDecimal valor,
        TipoTransacao tipo,
        LocalDate data,
        String observacao,
        Long categoriaId,
        String categoriaNome,
        String categoriaIcone
) {}