package com.finantrack.api.service;

import com.finantrack.api.dto.CategoriaRequest;
import com.finantrack.api.model.Categoria;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.repository.CategoriaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CategoriaService {

    private final CategoriaRepository categoriaRepository;

    public CategoriaService(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    public List<Categoria> listarPorTipo(TipoTransacao tipo) {
        return categoriaRepository.findByTipoAndAtivaTrue(tipo);
    }

    public List<Categoria> listarTodas() {
        return categoriaRepository.findAll();
    }

    public Categoria criar(CategoriaRequest request) {
        String nome = request.nome().trim();

        if (categoriaRepository.existsByNomeIgnoreCaseAndTipo(nome, request.tipo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Já existe uma categoria com esse nome e tipo");
        }

        Categoria categoria = new Categoria();
        categoria.setNome(nome);
        categoria.setTipo(request.tipo());
        categoria.setIcone(request.icone());

        return categoriaRepository.save(categoria);
    }

    public Categoria editar(Long id, CategoriaRequest request) {
        Categoria categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria não encontrada"));

        String nome = request.nome().trim();

        boolean mudouNomeOuTipo = !categoria.getNome().equalsIgnoreCase(nome)
                || categoria.getTipo() != request.tipo();

        if (mudouNomeOuTipo
                && categoriaRepository.existsByNomeIgnoreCaseAndTipo(nome, request.tipo())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Já existe uma categoria com esse nome e tipo");
        }

        categoria.setNome(nome);
        categoria.setTipo(request.tipo());
        categoria.setIcone(request.icone());

        return categoriaRepository.save(categoria);
    }

    public Categoria alterarStatus(Long id, boolean ativa) {
        Categoria categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria não encontrada"));

        categoria.setAtiva(ativa);

        return categoriaRepository.save(categoria);
    }
}