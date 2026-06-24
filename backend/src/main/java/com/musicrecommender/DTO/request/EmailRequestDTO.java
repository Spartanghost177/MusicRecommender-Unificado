package com.musicrecommender.dto;

/**
 * DTO para solicitudes de envío de correo electrónico.
 */
public class EmailRequestDTO {

    private String destinatario;
    private String asunto;
    private String cuerpo;

    // Constructor vacío requerido por Jackson
    public EmailRequestDTO() {}

    public EmailRequestDTO(String destinatario, String asunto, String cuerpo) {
        this.destinatario = destinatario;
        this.asunto = asunto;
        this.cuerpo = cuerpo;
    }

    public String getDestinatario() { return destinatario; }
    public void setDestinatario(String destinatario) { this.destinatario = destinatario; }

    public String getAsunto() { return asunto; }
    public void setAsunto(String asunto) { this.asunto = asunto; }

    public String getCuerpo() { return cuerpo; }
    public void setCuerpo(String cuerpo) { this.cuerpo = cuerpo; }
}