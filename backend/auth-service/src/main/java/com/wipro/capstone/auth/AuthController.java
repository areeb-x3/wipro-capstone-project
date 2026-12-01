package com.wipro.capstone.auth;

import io.jsonwebtoken.Claims;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import javax.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class AuthController {
    private final UserRepository users;
    private final JwtUtil jwt;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public AuthController(UserRepository users, JwtUtil jwt) { this.users = users; this.jwt = jwt; }

    @PostMapping("/auth/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Dtos.AuthResponse register(@Valid @RequestBody Dtos.RegisterRequest req) {
        if (users.existsByEmailIgnoreCase(req.email))
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists.");
        String role = "ADMIN".equalsIgnoreCase(req.role) ? "ADMIN" : "STUDENT";
        User u = new User();
        u.setUsername(req.username);
        u.setDisplayname(req.displayname != null && !req.displayname.isBlank() ? req.displayname : req.username);
        u.setEmail(req.email.trim());
        u.setPassword(encoder.encode(req.password));
        u.setPhone(req.phone);
        u.setRole(role);
        u = users.save(u);
        return new Dtos.AuthResponse(jwt.generate(u.getId(), u.getEmail(), u.getRole()), Dtos.UserResponse.of(u));
    }

    @PostMapping("/auth/login")
    public Dtos.AuthResponse login(@Valid @RequestBody Dtos.LoginRequest req) {
        User u = users.findByEmailIgnoreCase(req.email.trim())
            .filter(x -> encoder.matches(req.password, x.getPassword()))
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));
        return new Dtos.AuthResponse(jwt.generate(u.getId(), u.getEmail(), u.getRole()), Dtos.UserResponse.of(u));
    }

    @GetMapping("/auth/me")
    public Dtos.UserResponse me(@RequestHeader(value = "Authorization", required = false) String auth) {
        Claims c = jwt.requireClaims(auth);
        User u = users.findById(Long.valueOf(c.getSubject()))
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        return Dtos.UserResponse.of(u);
    }

    @GetMapping({"/users", "/users/"})
    public List<Dtos.UserResponse> all(@RequestHeader(value = "Authorization", required = false) String auth) {
        jwt.requireAdmin(auth);
        return users.findAll().stream().map(Dtos.UserResponse::of).collect(Collectors.toList());
    }
}
