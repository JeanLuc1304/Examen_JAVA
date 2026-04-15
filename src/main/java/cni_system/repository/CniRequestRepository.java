package cni_system.repository;

import cni_system.entity.CniRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import cni_system.entity.RequestStatus;

public interface CniRequestRepository extends JpaRepository<CniRequest, Long> {
    long countByStatus(String status);
    long countByStatus(RequestStatus status);
}