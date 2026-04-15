package cni_system.service;

import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
public class OtpService {

    // stockage temporaire (simple version)
    private final Map<String, String> otpStorage = new HashMap<>();

    // Générer OTP
    public String generateOtp(String username) {

        String otp = String.valueOf(100000 + new Random().nextInt(900000));

        otpStorage.put(username, otp);

        return otp;
    }

    // Vérifier OTP
    public boolean verifyOtp(String username, String otp) {

        if (!otpStorage.containsKey(username)) {
            return false;
        }

        return otpStorage.get(username).equals(otp);
    }

    // supprimer OTP après usage
    public void clearOtp(String username) {
        otpStorage.remove(username);
    }
}