package com.finantrack.api.dto;

import java.util.List;

public record DashboardResponse(
        ResumoGeralResponse geral,
        ResumoMesResponse mes,
        List<GastoCategoriaResponse> gastosPorCategoria,
        List<TransacaoResponse> recentes
) {}