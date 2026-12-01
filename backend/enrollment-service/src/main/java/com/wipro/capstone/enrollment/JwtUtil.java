package com.wipro.capstone.enrollment;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

/** Same token format in all three services (shared secret). */
@Component
public class JwtUtil {
    private final Key key;
    private final long expirationMs;

    public JwtUtil(@Value("${app.jwt.secret}") String secret, @Value("${app.jwt.expiration-ms}") long expirationMs) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.expirationMs = expirationMs;
    }

    public String generate(Long userId, String email, String role) {
        Date now = new Date();
        return Jwts.builder().setSubject(String.valueOf(userId)).claim("email", email).claim("role", role)
            .setIssuedAt(now).setExpiration(new Date(now.getTime() + expirationMs))
            .signWith(key, SignatureAlgorithm.HS256).compact();
    }

    /** Parses "Bearer xxx" header; throws 401 when missing/invalid. */
    public Claims requireClaims(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer "))
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Missing or invalid Authorization header");
        try {
            return Jwts.parserBuilder().setSigningKey(key).build().parseClaimsJws(authHeader.substring(7)).getBody();
        } catch (Exception e) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid or expired token");
        }
    }

    public Claims requireAdmin(String authHeader) {
        Claims c = requireClaims(authHeader);
        if (!"ADMIN".equals(c.get("role", String.class)))
            throw new ApiException(HttpStatus.FORBIDDEN, "Admin access required");
        return c;
    }
}
