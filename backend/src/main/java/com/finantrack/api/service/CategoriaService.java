package com.finantrack.api.service;

import com.finantrack.api.model.Categoria;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.repository.CategoriaRepository;
import org.springframework.stereotype.Service;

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
}