package com.example.contactmgmt.controller;

import com.example.contactmgmt.entity.Contact;
import com.example.contactmgmt.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contacts")
public class ContactController {
    @Autowired
    private ContactService service;

    @GetMapping
    public List<Contact> getAll() {
        return service.getAllContacts();
    }

    @GetMapping("/{id}")
    public Contact getById(@PathVariable Long id) {
        return service.getContactById(id);
    }

    @PostMapping
    public Contact create(@RequestBody Contact contact) {
        return service.saveContact(contact);
    }

    @PutMapping("/{id}")
    public Contact update(@PathVariable Long id, @RequestBody Contact contact) {
        contact.setId(id);
        return service.saveContact(contact);
    }

    @DeleteMapping("/{id}")
    public void softDelete(@PathVariable Long id) {
        service.softDelete(id);
    }

    @GetMapping("/search")
    public List<Contact> search(@RequestParam String query) {
        return service.search(query);
    }

    @GetMapping("/trash")
    public List<Contact> getTrash() {
        return service.getTrash();
    }

    @PostMapping("/{id}/restore")
    public void restore(@PathVariable Long id) {
        service.restore(id);
    }

    @DeleteMapping("/{id}/permanent")
    public void permanentDelete(@PathVariable Long id) {
        service.permanentDelete(id);
    }
}
