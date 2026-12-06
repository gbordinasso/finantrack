package com.finantrack.api.controller;

import com.finantrack.api.dto.ResumoFiltroResponse;
import com.finantrack.api.dto.TransacaoRequest;
import com.finantrack.api.dto.TransacaoResponse;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.service.TransacaoService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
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
    public List<TransacaoResponse> listar(
            Authentication authentication,
            @RequestParam(required = false) TipoTransacao tipo,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth mes,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicial,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFinal) {

        return transacaoService.listar(authentication.getName(), tipo, mes, dataInicial, dataFinal);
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

    @GetMapping("/resumo")
    public ResumoFiltroResponse resumo(
            Authentication authentication,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth mes,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicial,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFinal) {

        return transacaoService.resumo(authentication.getName(), mes, dataInicial, dataFinal);
    }
}