package cni_system.controller;

import cni_system.entity.CniRequest;
import cni_system.service.CniRequestService;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class CniRequestController {

    private final CniRequestService service;

    public CniRequestController(CniRequestService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    @PreAuthorize("hasAnyRole('USER','AGENT','ADMIN')")
    public CniRequest create(@RequestBody CniRequest req) {
        return service.create(req);
    }

    // READ ALL
    @GetMapping
    @PreAuthorize("hasAnyRole('USER','AGENT','ADMIN')")
    public List<CniRequest> getAll() {
        return service.getAll();
    }

    // READ ONE
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('USER','AGENT','ADMIN')")
    public CniRequest getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // WORKFLOW

    @PutMapping("/{id}/start")
    @PreAuthorize("hasAnyRole('AGENT','ADMIN')")
    public CniRequest start(@PathVariable Long id) {
        return service.startProcess(id);
    }

    @PutMapping("/{id}/validate")
    @PreAuthorize("hasAnyRole('AGENT','ADMIN')")
    public CniRequest validate(@PathVariable Long id) {
        return service.validate(id);
    }

    @PutMapping("/{id}/reject")
    @PreAuthorize("hasAnyRole('AGENT','ADMIN')")
    public CniRequest reject(@PathVariable Long id) {
        return service.reject(id);
    }

    @PutMapping("/{id}/print")
    @PreAuthorize("hasAnyRole('AGENT','ADMIN')")
    public CniRequest print(@PathVariable Long id) {
        return service.print(id);
    }

    @PutMapping("/{id}/archive")
    @PreAuthorize("hasRole('ADMIN')")
    public CniRequest archive(@PathVariable Long id) {
        return service.archive(id);
    }

    // DELETE
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}