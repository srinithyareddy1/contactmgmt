package com.example.contactmgmt.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "contacts")
public class Contact {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;
    private String phoneNumbers; // comma separated
    private String emailAddresses; // comma separated
    private String address;
    private String companyName;
    private String jobTitle;
    private LocalDate birthday;
    
    @Column(length = 1000)
    private String notes;
    private String profilePhoto;

    private boolean isFavorite;
    private String label; // Family, Friends, Work, Clients, etc.

    private boolean isDeleted;
    private LocalDateTime deletedAt;
}
