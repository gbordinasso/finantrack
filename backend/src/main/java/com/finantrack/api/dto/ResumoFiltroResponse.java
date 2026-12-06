package com.finantrack.api.dto;

import java.math.BigDecimal;

public record ResumoFiltroResponse(
        long quantidade,
        BigDecimal totalReceitas,
        BigDecimal totalDespesas
) {}