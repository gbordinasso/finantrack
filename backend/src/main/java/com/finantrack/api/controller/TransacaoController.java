package com.finantrack.api.controller;

import com.finantrack.api.dto.TransacaoRequest;
import com.finantrack.api.dto.TransacaoResponse;
import com.finantrack.api.service.TransacaoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/transacoes")
public class TransacaoController {

    private final TransacaoService transacaoService;

    public TransacaoController(TransacaoService transacaoService) {
        this.transacaoService = transacaoService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TransacaoResponse criar(Authentication authentication,
                                   @Valid @RequestBody TransacaoRequest request) {

        return transacaoService.criar(authentication.getName(), request);
    }

    @GetMapping
    public List<TransacaoResponse> listar(Authentication authentication) {

        return transacaoService.listar(authentication.getName());
    }

    @GetMapping("/{id}")
    public TransacaoResponse buscarPorId(Authentication authentication,
                                         @PathVariable Long id) {

        return transacaoService.buscarPorId(authentication.getName(), id);
    }

    @PutMapping("/{id}")
    public TransacaoResponse editar(Authentication authentication,
                                    @PathVariable Long id,
                                    @Valid @RequestBody TransacaoRequest request) {

        return transacaoService.editar(authentication.getName(), id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(Authentication authentication, @PathVariable Long id) {

        transacaoService.excluir(authentication.getName(), id);
    }
}