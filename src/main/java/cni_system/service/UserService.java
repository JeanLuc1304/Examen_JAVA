package cni_system.service;

import cni_system.entity.UserAuth;
import cni_system.repository.UserAuthRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserAuthRepository repo;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserAuthRepository repo, PasswordEncoder passwordEncoder) {
        this.repo = repo;
        this.passwordEncoder = passwordEncoder;
    }

    // CREATE (il manquait)
    public UserAuth createUser(UserAuth user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return repo.save(user);
    }

    // READ ALL
    public List<UserAuth> getAllUsers() {
        return repo.findAll();
    }

    // READ BY ID
    public UserAuth getUserById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // UPDATE
    public UserAuth updateUser(Long id, UserAuth user) {
        UserAuth existing = getUserById(id);

        existing.setUsername(user.getUsername());

        if (user.getPassword() != null && !user.getPassword().isEmpty()) {
            existing.setPassword(passwordEncoder.encode(user.getPassword()));
        }

        existing.setRole(user.getRole());

        return repo.save(existing);
    }

    // DELETE
    public void deleteUser(Long id) {
        repo.deleteById(id);
    }
}