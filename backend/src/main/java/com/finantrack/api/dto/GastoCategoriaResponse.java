package com.finantrack.api.dto;

import java.math.BigDecimal;

public record GastoCategoriaResponse(
        Long categoriaId,
        String nome,
        String icone,
        BigDecimal total,
        BigDecimal percentual
) {}