package com.example.contactmgmt;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ContactmgmtApplication {

	public static void main(String[] args) {
		SpringApplication.run(ContactmgmtApplication.class, args);
	}

}
