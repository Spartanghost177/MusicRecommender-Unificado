package com.musicrecommender.dto;

/**
 * DTO para enviar correo de bienvenida a un usuario nuevo.
 */
public class BienvenidaRequestDTO {

    private String destinatario;
    private String nombre;

    public BienvenidaRequestDTO() {}

    public String getDestinatario() { return destinatario; }
    public void setDestinatario(String destinatario) { this.destinatario = destinatario; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }
}