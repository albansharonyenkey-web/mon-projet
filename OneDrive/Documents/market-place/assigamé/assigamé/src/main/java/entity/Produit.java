package com.esgis2026.assigame.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "produit")
public class Produit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_produit;

    @Column(nullable = false, length = 50)
    private String nom_produit;

    @Column
    private String description;

    @Column(nullable = false)
    private LocalDateTime date_ajout;

    @Column(nullable = false, length = 20)
    private String statut;

    @ManyToOne
    @JoinColumn(name = "id_categorie_produit", nullable = false)
    private CategorieProduit categorieProduit;
}