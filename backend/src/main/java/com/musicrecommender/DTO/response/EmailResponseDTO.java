package com.musicrecommender.dto;

/**
 * DTO de respuesta para operaciones de correo electrónico.
 */
public class EmailResponseDTO {

    private boolean exito;
    private String mensaje;
    private String destinatario;

    public EmailResponseDTO() {}

    public EmailResponseDTO(boolean exito, String mensaje, String destinatario) {
        this.exito = exito;
        this.mensaje = mensaje;
        this.destinatario = destinatario;
    }

    public boolean isExito() { return exito; }
    public void setExito(boolean exito) { this.exito = exito; }

    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }

    public String getDestinatario() { return destinatario; }
    public void setDestinatario(String destinatario) { this.destinatario = destinatario; }
}