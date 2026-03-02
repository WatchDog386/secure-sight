package com.securenetwork.system;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = {"com.securenetwork.system"})
public class IntelligentNetworkSecurityMonitoringApplication {

    public static void main(String[] args) {
        SpringApplication.run(IntelligentNetworkSecurityMonitoringApplication.class, args);
    }
}
