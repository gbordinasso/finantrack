package com.finantrack.api.dto;

import java.math.BigDecimal;
import java.time.YearMonth;

public record ResumoMesResponse(
        YearMonth mes,
        BigDecimal receitasMes,
        BigDecimal despesasMes,
        BigDecimal saldoMes
) {}