package com.finantrack.api.service;

import com.finantrack.api.dto.ResumoFiltroResponse;
import com.finantrack.api.dto.TransacaoRequest;
import com.finantrack.api.dto.TransacaoResponse;
import com.finantrack.api.model.Categoria;
import com.finantrack.api.model.TipoTransacao;
import com.finantrack.api.model.Transacao;
import com.finantrack.api.model.Usuario;
import com.finantrack.api.repository.CategoriaRepository;
import com.finantrack.api.repository.TransacaoRepository;
import com.finantrack.api.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
public class TransacaoService {

    private final TransacaoRepository transacaoRepository;
    private final CategoriaRepository categoriaRepository;
    private final UsuarioRepository usuarioRepository;

    public TransacaoService(TransacaoRepository transacaoRepository,
                            CategoriaRepository categoriaRepository,
                            UsuarioRepository usuarioRepository) {
        this.transacaoRepository = transacaoRepository;
        this.categoriaRepository = categoriaRepository;
        this.usuarioRepository = usuarioRepository;
    }

    @Transactional
    public TransacaoResponse criar(String emailUsuario, TransacaoRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(emailUsuario)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Usuário não encontrado"));

        Categoria categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria não encontrada"));

        if (!categoria.isAtiva()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Categoria desativada");
        }

        if (categoria.getTipo() != request.tipo()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "O tipo da movimentação não combina com o da categoria");
        }

        Transacao transacao = new Transacao();
        transacao.setDescricao(request.descricao().trim());
        transacao.setValor(request.valor());
        transacao.setTipo(request.tipo());
        transacao.setData(request.data());
        transacao.setObservacao(request.observacao());
        transacao.setCategoria(categoria);
        transacao.setUsuario(usuario);

        return paraResponse(transacaoRepository.save(transacao));
    }

    private TransacaoResponse paraResponse(Transacao t) {
        return new TransacaoResponse(
                t.getId(),
                t.getDescricao(),
                t.getValor(),
                t.getTipo(),
                t.getData(),
                t.getObservacao(),
                t.getCategoria().getId(),
                t.getCategoria().getNome(),
                t.getCategoria().getIcone()
        );
    }

    @Transactional(readOnly = true)
    public List<TransacaoResponse> listar(String emailUsuario, TipoTransacao tipo,
                                          YearMonth mes, LocalDate dataInicial, LocalDate dataFinal) {

        LocalDate[] periodo = resolverPeriodo(mes, dataInicial, dataFinal);

        return transacaoRepository.filtrar(emailUsuario, tipo, periodo[0], periodo[1])
                .stream()
                .map(this::paraResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public TransacaoResponse buscarPorId(String emailUsuario, Long id) {
        Transacao transacao = transacaoRepository.findByIdAndUsuarioEmail(id, emailUsuario)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transação não encontrada"));
        return paraResponse(transacao);
    }

    @Transactional
    public TransacaoResponse editar(String emailUsuario, Long id, TransacaoRequest request) {
        Transacao transacao = transacaoRepository.findByIdAndUsuarioEmail(id, emailUsuario)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transação não encontrada"));

        Categoria categoria = categoriaRepository.findById(request.categoriaId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Categoria não encontrada"));

        if (categoria.getTipo() != request.tipo()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "O tipo da movimentação não combina com o da categoria");
        }

        boolean trocouCategoria = !categoria.getId().equals(transacao.getCategoria().getId());

        if (trocouCategoria && !categoria.isAtiva()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Categoria desativada");
        }

        transacao.setDescricao(request.descricao().trim());
        transacao.setValor(request.valor());
        transacao.setTipo(request.tipo());
        transacao.setData(request.data());
        transacao.setObservacao(request.observacao());
        transacao.setCategoria(categoria);

        return paraResponse(transacaoRepository.save(transacao));
    }

    @Transactional
    public void excluir(String emailUsuario, Long id) {
        Transacao transacao = transacaoRepository.findByIdAndUsuarioEmail(id, emailUsuario)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Transação não encontrada"));

        transacaoRepository.delete(transacao);
    }

    private LocalDate[] resolverPeriodo(YearMonth mes, LocalDate dataInicial, LocalDate dataFinal) {
        if (mes != null && (dataInicial != null || dataFinal != null)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Informe o mês ou o período (data inicial e/ou final), não os dois");
        }

        if (mes != null) {
            dataInicial = mes.atDay(1);
            dataFinal = mes.atEndOfMonth();
        }

        if (dataInicial != null && dataFinal != null && dataInicial.isAfter(dataFinal)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "A data inicial não pode ser maior que a data final");
        }

        return new LocalDate[] {dataInicial, dataFinal};
    }

    @Transactional(readOnly = true)
    public ResumoFiltroResponse resumo(String emailUsuario, YearMonth mes,
                                       LocalDate dataInicial, LocalDate dataFinal) {
        LocalDate[] periodo = resolverPeriodo(mes, dataInicial, dataFinal);

        return new ResumoFiltroResponse(
                transacaoRepository.contar(emailUsuario, periodo[0], periodo[1]),
                transacaoRepository.somarPorTipo(emailUsuario, TipoTransacao.RECEITA, periodo[0], periodo[1]),
                transacaoRepository.somarPorTipo(emailUsuario, TipoTransacao.DESPESA, periodo[0], periodo[1])
        );
    }
}