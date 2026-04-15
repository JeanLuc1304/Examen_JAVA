package cni_system.controller;

import cni_system.entity.Citizen;
import cni_system.service.CniVerificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/verify")
public class CniVerificationController {

    private final CniVerificationService service;

    public CniVerificationController(CniVerificationService service) {
        this.service = service;
    }

    @GetMapping("/{nationalId}")
    public ResponseEntity<Citizen> verify(@PathVariable String nationalId) {

        return ResponseEntity.ok(service.verifyCitizen(nationalId));
    }
}