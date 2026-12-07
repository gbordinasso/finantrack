package com.finantrack.api.exception;

import com.finantrack.api.dto.ErroResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class TratadorDeErros {

    private static final Logger log = LoggerFactory.getLogger(TratadorDeErros.class);

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<ErroResponse> tratarStatus(ResponseStatusException ex) {
        int status = ex.getStatusCode().value();
        String mensagem = ex.getReason() != null ? ex.getReason() : "Erro inesperado";

        return ResponseEntity
                .status(status)
                .body(new ErroResponse(LocalDateTime.now(), status, mensagem));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErroResponse> tratarValidacao(MethodArgumentNotValidException ex) {
        Map<String, String> campos = new LinkedHashMap<>();

        for (FieldError erro : ex.getBindingResult().getFieldErrors()) {
            campos.putIfAbsent(erro.getField(), erro.getDefaultMessage());
        }

        int status = HttpStatus.BAD_REQUEST.value();

        return ResponseEntity
                .status(status)
                .body(new ErroResponse(LocalDateTime.now(), status, "Dados inválidos", campos));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErroResponse> tratarCorpoInvalido(HttpMessageNotReadableException ex) {
        int status = HttpStatus.BAD_REQUEST.value();

        return ResponseEntity
                .status(status)
                .body(new ErroResponse(LocalDateTime.now(), status,
                        "Corpo da requisição inválido ou com formato incorreto"));
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<ErroResponse> tratarParametroInvalido(MethodArgumentTypeMismatchException ex) {
        int status = HttpStatus.BAD_REQUEST.value();

        return ResponseEntity
                .status(status)
                .body(new ErroResponse(LocalDateTime.now(), status,
                        "Parâmetro '" + ex.getName() + "' com valor inválido"));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErroResponse> tratarGenerico(Exception ex) {
        if (ex instanceof org.springframework.web.ErrorResponse erroSpring) {
            int status = erroSpring.getStatusCode().value();
            return ResponseEntity
                    .status(status)
                    .body(new ErroResponse(LocalDateTime.now(), status, "Requisição inválida"));
        }

        log.error("Erro inesperado", ex);

        int status = HttpStatus.INTERNAL_SERVER_ERROR.value();
        return ResponseEntity
                .status(status)
                .body(new ErroResponse(LocalDateTime.now(), status,
                        "Erro interno do servidor. Tente novamente mais tarde."));
    }
}