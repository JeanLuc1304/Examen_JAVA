package cni_system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = "cni_system")
public class CniSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(CniSystemApplication.class, args);
	}
}