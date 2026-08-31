package com.santech.seims.security;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/**
 * JWT configuration properties.
 * Set these in application.properties:
 *   seims.jwt.secret=your-256-bit-secret-key
 *   seims.jwt.expiration-ms=86400000
 */
@Component
@ConfigurationProperties(prefix = "seims.jwt")
public class JwtProperties {

    /** Secret key used to sign JWT tokens (min 256 bits recommended). */
    private String secret = "changeme-replace-with-a-secure-random-256-bit-key";

    /** Token validity in milliseconds (default: 24 hours). */
    private long expirationMs = 86_400_000L;

    public String getSecret() { return secret; }
    public void setSecret(String secret) { this.secret = secret; }

    public long getExpirationMs() { return expirationMs; }
    public void setExpirationMs(long expirationMs) { this.expirationMs = expirationMs; }
}
