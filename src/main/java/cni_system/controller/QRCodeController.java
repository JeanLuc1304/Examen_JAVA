package cni_system.controller;

import cni_system.entity.Citizen;
import cni_system.repository.CitizenRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/qr")
public class QRCodeController {

    private final CitizenRepository repo;

    public QRCodeController(CitizenRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/verify/{id}")
    public Citizen verify(@PathVariable Long id) {

        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));
    }
}