package com.kiran.backend_cinemood;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;


@SpringBootApplication
@EnableFeignClients
public class BackendCinemoodApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendCinemoodApplication.class, args);
	}

}
