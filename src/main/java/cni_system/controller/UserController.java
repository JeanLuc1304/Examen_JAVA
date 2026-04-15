package cni_system.controller;

import cni_system.entity.UserAuth;
import cni_system.service.UserService;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public UserAuth create(@RequestBody UserAuth user) {
        return userService.createUser(user);
    }

    @PreAuthorize("hasAnyRole('ADMIN','AGENT')")
    @GetMapping
    public List<UserAuth> getAll() {
        return userService.getAllUsers();
    }
}