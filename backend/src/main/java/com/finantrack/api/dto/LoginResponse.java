package com.finantrack.api.dto;

public record LoginResponse(String token, UsuarioResponse usuario) {
}