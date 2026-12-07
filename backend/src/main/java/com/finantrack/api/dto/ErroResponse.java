package com.finantrack.api.dto;

import java.time.LocalDateTime;
import java.util.Map;

public record ErroResponse(
        LocalDateTime timestamp,
        int status,
        String mensagem,
        Map<String, String> campos
) {
    public ErroResponse(LocalDateTime timestamp, int status, String mensagem) {
        this(timestamp, status, mensagem, null);
    }
}