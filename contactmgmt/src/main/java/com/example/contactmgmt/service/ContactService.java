package com.example.contactmgmt.service;

import com.example.contactmgmt.entity.Contact;
import com.example.contactmgmt.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ContactService {
    @Autowired
    private ContactRepository repository;

    public List<Contact> getAllContacts() {
        return repository.findByIsDeletedFalse();
    }

    public Contact getContactById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Contact saveContact(Contact contact) {
        return repository.save(contact);
    }

    public void softDelete(Long id) {
        Contact contact = repository.findById(id).orElse(null);
        if (contact != null) {
            contact.setDeleted(true);
            contact.setDeletedAt(LocalDateTime.now());
            repository.save(contact);
        }
    }

    public List<Contact> search(String query) {
        return repository.searchContacts(query);
    }

    public List<Contact> getTrash() {
        return repository.findByIsDeletedTrue();
    }

    public void restore(Long id) {
        Contact contact = repository.findById(id).orElse(null);
        if (contact != null) {
            contact.setDeleted(false);
            contact.setDeletedAt(null);
            repository.save(contact);
        }
    }

    public void permanentDelete(Long id) {
        repository.deleteById(id);
    }

    // Runs every day to delete trash older than 30 days
    @Scheduled(cron = "0 0 0 * * ?")
    public void cleanupTrash() {
        LocalDateTime threshold = LocalDateTime.now().minusDays(30);
        List<Contact> oldTrash = repository.findByDeletedAtBefore(threshold);
        repository.deleteAll(oldTrash);
    }
}
