package com.finantrack.api.service;

import com.finantrack.api.dto.DashboardResponse;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.YearMonth;

@Service
public class DashboardService {

    private final TransacaoService transacaoService;

    public DashboardService(TransacaoService transacaoService) {
        this.transacaoService = transacaoService;
    }

    @Transactional(readOnly = true)
    public DashboardResponse montar(String emailUsuario, YearMonth mes) {
        YearMonth mesReferencia = (mes != null) ? mes : YearMonth.now();

        return new DashboardResponse(
                transacaoService.resumoGeral(emailUsuario),
                transacaoService.resumoMes(emailUsuario, mesReferencia),
                transacaoService.gastosPorCategoria(emailUsuario, mesReferencia),
                transacaoService.recentes(emailUsuario)
        );
    }
}