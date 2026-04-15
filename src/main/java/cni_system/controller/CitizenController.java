package cni_system.controller;

import cni_system.entity.Citizen;
import cni_system.service.CitizenService;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/citizens")
public class CitizenController {

    private final CitizenService citizenService;

    public CitizenController(CitizenService citizenService) {
        this.citizenService = citizenService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public Citizen create(@RequestBody Citizen c) {
        return citizenService.createCitizen(c);
    }

    @PreAuthorize("hasAnyRole('ADMIN','AGENT')")
    @PutMapping("/{id}")
    public Citizen update(@PathVariable Long id, @RequestBody Citizen c) {
        return citizenService.update(id, c);
    }

    @PreAuthorize("hasAnyRole('ADMIN','AGENT','USER')")
    @GetMapping
    public List<Citizen> getAll() {
        return citizenService.getAll();
    }

    @PreAuthorize("hasAnyRole('ADMIN','AGENT','USER')")
    @GetMapping("/{id}")
    public Citizen getById(@PathVariable Long id) {
        return citizenService.getById(id);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        citizenService.delete(id);
    }
}