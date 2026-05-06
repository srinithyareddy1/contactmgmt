package com.example.contactmgmt.repository;

import com.example.contactmgmt.entity.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    List<Contact> findByIsDeletedFalse();
    List<Contact> findByIsDeletedTrue();
    
    @Query("SELECT c FROM Contact c WHERE c.isDeleted = false AND (" +
           "LOWER(c.fullName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.phoneNumbers) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.emailAddresses) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.companyName) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<Contact> searchContacts(@Param("query") String query);

    List<Contact> findByDeletedAtBefore(LocalDateTime dateTime);
}
