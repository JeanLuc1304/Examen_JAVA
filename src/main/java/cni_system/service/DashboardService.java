package cni_system.service;

import cni_system.dto.DashboardStats;
import cni_system.entity.RequestStatus;
import cni_system.repository.CniRequestRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final CniRequestRepository repo;

    public DashboardService(CniRequestRepository repo) {
        this.repo = repo;
    }

    public DashboardStats getStats() {

        return new DashboardStats(
                repo.count(),
                repo.countByStatus(RequestStatus.EN_ATTENTE),
                repo.countByStatus(RequestStatus.EN_COURS),
                repo.countByStatus(RequestStatus.VALIDEE),
                repo.countByStatus(RequestStatus.REJETEE),
                repo.countByStatus(RequestStatus.IMPRIMEE),
                repo.countByStatus(RequestStatus.ARCHIVEE)
        );
    }
}