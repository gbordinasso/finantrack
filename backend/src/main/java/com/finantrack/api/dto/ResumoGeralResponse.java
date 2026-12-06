package com.finantrack.api.dto;

import java.math.BigDecimal;

public record ResumoGeralResponse(
        BigDecimal saldoAtual,
        BigDecimal totalReceitas,
        BigDecimal totalDespesas
) {}