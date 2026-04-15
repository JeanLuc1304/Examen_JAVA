package cni_system.controller;

import cni_system.dto.LoginRequest;
import cni_system.dto.LoginResponse;
import cni_system.security.JwtService;
import cni_system.service.OtpService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final OtpService otpService;
    private final UserDetailsService userDetailsService;

    public AuthController(AuthenticationManager authManager,
                          JwtService jwtService,
                          OtpService otpService,
                          UserDetailsService userDetailsService) {
        this.authManager = authManager;
        this.jwtService = jwtService;
        this.otpService = otpService;
        this.userDetailsService = userDetailsService;
    }

    // STEP 1: LOGIN → OTP
    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {

        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );

        String otp = otpService.generateOtp(request.getUsername());

        return "OTP GENERATED: " + otp;
    }

    // STEP 2: VERIFY OTP → JWT
    @PostMapping("/verify-otp")
    public LoginResponse verifyOtp(@RequestParam String username,
                                   @RequestParam String otp) {

        if (!otpService.verifyOtp(username, otp)) {
            throw new RuntimeException("Invalid OTP");
        }

        otpService.clearOtp(username);

        UserDetails user = userDetailsService.loadUserByUsername(username);

        String token = jwtService.generateToken(user);

        return new LoginResponse(token);
    }
}