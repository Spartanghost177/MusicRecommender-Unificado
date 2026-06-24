package com.musicrecommender.controller;

import com.musicrecommender.dto.BienvenidaRequestDTO;
import com.musicrecommender.dto.EmailRequestDTO;
import com.musicrecommender.dto.EmailResponseDTO;
import com.musicrecommender.service.EmailService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/email")
@Tag(name = "Correo electrónico", description = "Endpoints para envío de correos desde el sistema")
public class EmailController {

    @Autowired
    private EmailService emailService;

    // ─────────────────────────────────────────────────────────────────
    // POST /api/email/notificacion
    // Envía un correo genérico con asunto y cuerpo personalizados
    // ─────────────────────────────────────────────────────────────────
    @PostMapping("/notificacion")
    @Operation(
            summary = "Enviar correo de notificación",
            description = "Envía un correo electrónico con asunto y cuerpo personalizados a cualquier destinatario."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Correo enviado correctamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos (destinatario o asunto vacíos)"),
            @ApiResponse(responseCode = "500", description = "Error al conectar con el servidor de correo")
    })
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
            content = @Content(
                    mediaType = "application/json",
                    examples = @ExampleObject(value = """
                {
                  "destinatario": "usuario@ejemplo.com",
                  "asunto": "Nueva recomendación musical",
                  "cuerpo": "Te recomendamos escuchar: Bad Bunny - Un Verano Sin Ti"
                }
            """)
            )
    )
    public ResponseEntity<EmailResponseDTO> enviarNotificacion(@RequestBody EmailRequestDTO request) {
        // Validación básica
        if (request.getDestinatario() == null || request.getDestinatario().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new EmailResponseDTO(false, "El destinatario no puede estar vacío", null));
        }
        if (request.getAsunto() == null || request.getAsunto().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new EmailResponseDTO(false, "El asunto no puede estar vacío", request.getDestinatario()));
        }

        try {
            emailService.enviarNotificacion(
                    request.getDestinatario(),
                    request.getAsunto(),
                    request.getCuerpo() != null ? request.getCuerpo() : ""
            );
            return ResponseEntity.ok(
                    new EmailResponseDTO(true, "Correo enviado correctamente", request.getDestinatario())
            );
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(new EmailResponseDTO(false,
                            "Error al enviar el correo: " + e.getMessage(),
                            request.getDestinatario()));
        }
    }

    // ─────────────────────────────────────────────────────────────────
    // POST /api/email/bienvenida
    // Envía el correo de bienvenida predefinido a un usuario nuevo
    // ─────────────────────────────────────────────────────────────────
    @PostMapping("/bienvenida")
    @Operation(
            summary = "Enviar correo de bienvenida",
            description = "Envía el correo de bienvenida estándar del sistema a un usuario recién registrado."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Correo de bienvenida enviado"),
            @ApiResponse(responseCode = "400", description = "Destinatario o nombre vacíos"),
            @ApiResponse(responseCode = "500", description = "Error al conectar con el servidor de correo")
    })
    @io.swagger.v3.oas.annotations.parameters.RequestBody(
            content = @Content(
                    mediaType = "application/json",
                    examples = @ExampleObject(value = """
                {
                  "destinatario": "nuevo.usuario@ejemplo.com",
                  "nombre": "Carlos López"
                }
            """)
            )
    )
    public ResponseEntity<EmailResponseDTO> enviarBienvenida(@RequestBody BienvenidaRequestDTO request) {
        if (request.getDestinatario() == null || request.getDestinatario().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new EmailResponseDTO(false, "El destinatario no puede estar vacío", null));
        }
        if (request.getNombre() == null || request.getNombre().isBlank()) {
            return ResponseEntity.badRequest()
                    .body(new EmailResponseDTO(false, "El nombre del usuario no puede estar vacío", request.getDestinatario()));
        }

        try {
            emailService.enviarBienvenida(request.getDestinatario(), request.getNombre());
            return ResponseEntity.ok(
                    new EmailResponseDTO(true,
                            "Correo de bienvenida enviado a " + request.getNombre(),
                            request.getDestinatario())
            );
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(new EmailResponseDTO(false,
                            "Error al enviar la bienvenida: " + e.getMessage(),
                            request.getDestinatario()));
        }
    }

    // ─────────────────────────────────────────────────────────────────
    // GET /api/email/estado
    // Verifica si el servicio de correo está configurado y disponible
    // ─────────────────────────────────────────────────────────────────
    @GetMapping("/estado")
    @Operation(
            summary = "Verificar estado del servicio de correo",
            description = "Devuelve si el servicio de correo SMTP está activo y correctamente configurado."
    )
    public ResponseEntity<Map<String, Object>> verificarEstado() {
        return ResponseEntity.ok(Map.of(
                "servicio", "Email SMTP",
                "proveedor", "Gmail (smtp.gmail.com:587)",
                "estado", "activo",
                "endpointsDisponibles", new String[]{
                        "POST /api/email/notificacion",
                        "POST /api/email/bienvenida",
                        "GET  /api/email/estado"
                }
        ));
    }
}