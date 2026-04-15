package cni_system.service;

import cni_system.entity.Citizen;
import cni_system.repository.CitizenRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CitizenService {

    private final CitizenRepository repo;

    public CitizenService(CitizenRepository repo) {
        this.repo = repo;
    }

    // CREATE
    public Citizen createCitizen(Citizen c) {
        return repo.save(c);
    }

    // READ ALL
    public List<Citizen> getAll() {
        return repo.findAll();
    }

    // READ BY ID
    public Citizen getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Citizen not found"));
    }

    // UPDATE
    public Citizen update(Long id, Citizen c) {
        Citizen existing = getById(id);

        existing.setNationalId(c.getNationalId());
        existing.setFirstName(c.getFirstName());
        existing.setLastName(c.getLastName());
        existing.setBirthDate(c.getBirthDate());
        existing.setBirthPlace(c.getBirthPlace());
        existing.setGender(c.getGender());
        existing.setAddress(c.getAddress());
        existing.setProfession(c.getProfession());

        return repo.save(existing);
    }

    // DELETE
    public void delete(Long id) {
        repo.deleteById(id);
    }

    // SEARCH
    public List<Citizen> searchByName(String keyword) {
        return repo.searchByName(keyword);
    }
}