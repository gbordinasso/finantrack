package com.finantrack.api.config;

import org.springframework.security.core.Authentication;

public final class UsuarioLogado {

    private UsuarioLogado() {
    }

    public static Long id(Authentication authentication) {
        return (Long) authentication.getPrincipal();
    }
}