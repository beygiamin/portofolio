package com.systemdisturber.portfolio.config;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

import javax.sql.DataSource;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.zaxxer.hikari.HikariDataSource;

@Configuration
public class DatabaseConfiguration {

    @Bean
    DataSource dataSource(
            @Value("${DATABASE_URL}") String databaseUrl,
            @Value("${DATABASE_USERNAME:}") String username,
            @Value("${DATABASE_PASSWORD:}") String password) {
        HikariDataSource dataSource = new HikariDataSource();
        if (databaseUrl.startsWith("jdbc:")) {
            dataSource.setJdbcUrl(databaseUrl);
            if (!username.isBlank()) dataSource.setUsername(username);
            if (!password.isBlank()) dataSource.setPassword(password);
        } else {
            URI uri = URI.create(databaseUrl);
            if (!"postgres".equals(uri.getScheme()) && !"postgresql".equals(uri.getScheme())) {
                throw new IllegalArgumentException("DATABASE_URL must be a JDBC or PostgreSQL URL");
            }

            String authority = uri.getRawAuthority();
            if (authority == null || uri.getRawPath() == null || uri.getRawPath().isBlank()) {
                throw new IllegalArgumentException("DATABASE_URL must include a database host and name");
            }
            int credentialsEnd = authority.lastIndexOf('@');
            String credentials = credentialsEnd >= 0 ? authority.substring(0, credentialsEnd) : null;
            String host = credentialsEnd >= 0 ? authority.substring(credentialsEnd + 1) : authority;
            String jdbcUrl = "jdbc:postgresql://" + host + uri.getRawPath()
                    + (uri.getRawQuery() == null ? "" : "?" + uri.getRawQuery());
            dataSource.setJdbcUrl(jdbcUrl);

            if (credentials != null) {
                int separator = credentials.indexOf(':');
                String uriUsername = separator < 0 ? credentials : credentials.substring(0, separator);
                String uriPassword = separator < 0 ? "" : credentials.substring(separator + 1);
                dataSource.setUsername(decodeCredential(uriUsername));
                dataSource.setPassword(decodeCredential(uriPassword));
            } else {
                if (!username.isBlank()) dataSource.setUsername(username);
                if (!password.isBlank()) dataSource.setPassword(password);
            }
        }
        return dataSource;
    }

    private String decodeCredential(String credential) {
        return URLDecoder.decode(credential.replace("+", "%2B"), StandardCharsets.UTF_8);
    }
}
