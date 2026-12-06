package com.finantrack.api.service;

import com.finantrack.api.dto.AlterarEmailRequest;
import com.finantrack.api.dto.AlterarSenhaRequest;
import com.finantrack.api.dto.AtualizarPerfilRequest;
import com.finantrack.api.dto.UsuarioResponse;
import com.finantrack.api.model.Usuario;
import com.finantrack.api.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PerfilService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public PerfilService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UsuarioResponse buscar(Long usuarioId) {

        return paraResponse(buscarUsuario(usuarioId));
    }

    public UsuarioResponse atualizarNome(Long usuarioId, AtualizarPerfilRequest request) {
        Usuario usuario = buscarUsuario(usuarioId);
        usuario.setNome(request.nome().trim());

        return paraResponse(usuarioRepository.save(usuario));
    }

    public void alterarSenha(Long usuarioId, AlterarSenhaRequest request) {
        Usuario usuario = buscarUsuario(usuarioId);

        if (!passwordEncoder.matches(request.senhaAtual(), usuario.getSenha())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Senha atual incorreta");
        }

        if (passwordEncoder.matches(request.novaSenha(), usuario.getSenha())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "A nova senha deve ser diferente da atual");
        }

        usuario.setSenha(passwordEncoder.encode(request.novaSenha()));

        usuarioRepository.save(usuario);
    }

    public UsuarioResponse alterarEmail(Long usuarioId, AlterarEmailRequest request) {
        Usuario usuario = buscarUsuario(usuarioId);

        if (!passwordEncoder.matches(request.senhaAtual(), usuario.getSenha())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Senha atual incorreta");
        }

        String novoEmail = request.novoEmail().trim().toLowerCase();

        if (novoEmail.equals(usuario.getEmail())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "O novo e-mail deve ser diferente do atual");
        }

        if (usuarioRepository.existsByEmail(novoEmail)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "E-mail já cadastrado");
        }

        usuario.setEmail(novoEmail);

        return paraResponse(usuarioRepository.save(usuario));
    }

    private Usuario buscarUsuario(Long usuarioId) {
        return usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Usuário não encontrado"));
    }

    private UsuarioResponse paraResponse(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNome(), u.getEmail());
    }
}