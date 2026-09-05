package com.esgis2026.assigame.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@EqualsAndHashCode(of = "id_categorie_produit")
@ToString
@Table(name = "categorie_produit")
public class CategorieProduit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_categorie_produit;

    @Column(unique = true, nullable = false, length = 40)
    private String nom_categorieproduit;

    @Column(unique = true, nullable = false, length = 100)
    private String description_categorieproduit;
}