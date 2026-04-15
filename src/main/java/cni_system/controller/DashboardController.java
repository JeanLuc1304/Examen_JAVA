package cni_system.controller;

import cni_system.dto.DashboardDto;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import cni_system.service.DashboardService;
import cni_system.dto.DashboardStats;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardStats getDashboard() {
        return dashboardService.getStats();
    }
}