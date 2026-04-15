package cni_system.service;

import cni_system.entity.CniRequest;
import cni_system.entity.RequestStatus;
import cni_system.repository.CniRequestRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class CniRequestService {

    private final CniRequestRepository repo;

    public CniRequestService(CniRequestRepository repo) {
        this.repo = repo;
    }

    // CREATE
    public CniRequest create(CniRequest req) {
        req.setRequestNumber(UUID.randomUUID().toString());
        req.setStatus(RequestStatus.EN_ATTENTE);
        req.setRequestDate(LocalDate.now());
        return repo.save(req);
    }

    public List<CniRequest> getAll() {
        return repo.findAll();
    }

    public CniRequest getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Request not found"));
    }

    // WORKFLOW

    public CniRequest updateStatus(Long id, RequestStatus status) {
        CniRequest req = getById(id);
        req.setStatus(status);
        return repo.save(req);
    }

    public CniRequest startProcess(Long id) {
        return changeStatus(id, RequestStatus.EN_COURS);
    }

    public CniRequest validate(Long id) {
        return changeStatus(id, RequestStatus.VALIDEE);
    }

    public CniRequest reject(Long id) {
        return changeStatus(id, RequestStatus.REJETEE);
    }

    public CniRequest print(Long id) {
        return changeStatus(id, RequestStatus.IMPRIMEE);
    }

    public CniRequest archive(Long id) {
        return changeStatus(id, RequestStatus.ARCHIVEE);
    }

    private CniRequest changeStatus(Long id, RequestStatus status) {
        CniRequest req = getById(id);
        req.setStatus(status);
        return repo.save(req);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    private void validateTransition(RequestStatus current, RequestStatus next) {

        //  ARCHIVEE = bloqué total
        if (current == RequestStatus.ARCHIVEE) {
            throw new RuntimeException("Impossible de modifier une demande ARCHIVEE");
        }

        //  VALIDEE ne peut pas revenir en arrière
        if (current == RequestStatus.VALIDEE && next != RequestStatus.IMPRIMEE && next != RequestStatus.ARCHIVEE) {
            throw new RuntimeException("Transition invalide depuis VALIDEE");
        }

        //  EN_ATTENTE → seulement EN_COURS
        if (current == RequestStatus.EN_ATTENTE && next != RequestStatus.EN_COURS) {
            throw new RuntimeException("Une demande EN_ATTENTE doit passer à EN_COURS");
        }

        //  EN_COURS → VALIDEE ou REJETEE
        if (current == RequestStatus.EN_COURS &&
                next != RequestStatus.VALIDEE &&
                next != RequestStatus.REJETEE) {
            throw new RuntimeException("Une demande EN_COURS doit être VALIDEE ou REJETEE");
        }

        //  REJETEE = bloqué
        if (current == RequestStatus.REJETEE) {
            throw new RuntimeException("Une demande REJETEE ne peut pas être modifiée");
        }
    }


}