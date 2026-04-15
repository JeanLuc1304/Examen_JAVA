package cni_system.service;

import cni_system.entity.Citizen;
import cni_system.repository.CitizenRepository;
import org.springframework.stereotype.Service;

@Service
public class CniVerificationService {

    private final CitizenRepository repo;

    public CniVerificationService(CitizenRepository repo) {
        this.repo = repo;
    }

    public Citizen verifyCitizen(String nationalId) {

        return repo.findByNationalId(nationalId)
                .orElseThrow(() -> new RuntimeException("CNI NOT FOUND"));
    }
}