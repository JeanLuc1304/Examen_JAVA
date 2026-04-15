package cni_system.config;

import cni_system.entity.UserAuth;
import cni_system.repository.UserAuthRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.LocalDateTime;
import cni_system.entity.Role;
import cni_system.entity.Status;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner init(UserAuthRepository repo, PasswordEncoder encoder) {
        return args -> {

            if (repo.findByUsername("admin").isEmpty()) {

                UserAuth u = new UserAuth();
                u.setUsername("admin");
                u.setPassword(encoder.encode("1234"));
                u.setEmail("admin@gmail.com");
                u.setStatus(Status.ACTIVE);
                u.setRole(Role.ADMIN);

                repo.save(u);

                System.out.println("ADMIN USER CREATED");
            }
        };
    }
}