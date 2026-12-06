package com.finantrack.api.controller;

import com.finantrack.api.dto.AlterarSenhaRequest;
import com.finantrack.api.dto.AtualizarPerfilRequest;
import com.finantrack.api.dto.UsuarioResponse;
import com.finantrack.api.service.PerfilService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/perfil")
public class PerfilController {

    private final PerfilService perfilService;

    public PerfilController(PerfilService perfilService) {
        this.perfilService = perfilService;
    }

    @GetMapping
    public UsuarioResponse buscar(Authentication authentication) {

        return perfilService.buscar(authentication.getName());
    }

    @PutMapping
    public UsuarioResponse atualizarNome(Authentication authentication,
                                         @Valid @RequestBody AtualizarPerfilRequest request) {
        return perfilService.atualizarNome(authentication.getName(), request);
    }

    @PutMapping("/senha")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void alterarSenha(Authentication authentication,
                             @Valid @RequestBody AlterarSenhaRequest request) {
        perfilService.alterarSenha(authentication.getName(), request);
    }
}