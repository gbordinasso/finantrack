package com.finantrack.api.controller;

import com.finantrack.api.config.UsuarioLogado;
import com.finantrack.api.dto.AlterarEmailRequest;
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

        return perfilService.buscar(UsuarioLogado.id(authentication));
    }

    @PutMapping
    public UsuarioResponse atualizarNome(Authentication authentication,
                                         @Valid @RequestBody AtualizarPerfilRequest request) {
        return perfilService.atualizarNome(UsuarioLogado.id(authentication), request);
    }

    @PutMapping("/senha")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void alterarSenha(Authentication authentication,
                             @Valid @RequestBody AlterarSenhaRequest request) {
        perfilService.alterarSenha(UsuarioLogado.id(authentication), request);
    }

    @PutMapping("/email")
    public UsuarioResponse alterarEmail(Authentication authentication,
                                        @Valid @RequestBody AlterarEmailRequest request) {
        return perfilService.alterarEmail(UsuarioLogado.id(authentication), request);
    }
}