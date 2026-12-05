package com.finantrack.api.controller;

import com.finantrack.api.dto.CategoriaRequest;
import com.finantrack.api.model.Categoria;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.service.CategoriaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categorias")
public class CategoriaController {

    private final CategoriaService categoriaService;

    public CategoriaController(CategoriaService categoriaService) {
        this.categoriaService = categoriaService;
    }

    @GetMapping
    public List<Categoria> listar(@RequestParam TipoTransacao tipo) {
        return categoriaService.listarPorTipo(tipo);
    }

    @GetMapping("/todas")
    public List<Categoria> listarTodas() {
        return categoriaService.listarTodas();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Categoria criar(@Valid @RequestBody CategoriaRequest request) {
        return categoriaService.criar(request);
    }

    @PutMapping("/{id}")
    public Categoria editar(@PathVariable Long id,
                            @Valid @RequestBody CategoriaRequest request) {
        return categoriaService.editar(id, request);
    }

    @PatchMapping("/{id}/ativa")
    public Categoria alterarStatus(@PathVariable Long id,
                                   @RequestParam boolean valor) {
        return categoriaService.alterarStatus(id, valor);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void desativar(@PathVariable Long id) {
        categoriaService.alterarStatus(id, false);
    }
}