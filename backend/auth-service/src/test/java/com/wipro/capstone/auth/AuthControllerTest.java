package com.wipro.capstone.auth;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AuthController.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserRepository userRepository;

    @MockBean
    private JwtUtil jwtUtil;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @Test
    void register_success() throws Exception {
        Dtos.RegisterRequest req = new Dtos.RegisterRequest();
        req.username = "student1";
        req.displayname = "Student One";
        req.email = "student1@example.com";
        req.password = "password123";
        req.phone = "9876543210";
        req.role = "STUDENT";

        User saved = new User();
        saved.setId(1L);
        saved.setUsername(req.username);
        saved.setDisplayname(req.displayname);
        saved.setEmail(req.email);
        saved.setPassword(encoder.encode(req.password));
        saved.setPhone(req.phone);
        saved.setRole("STUDENT");

        when(userRepository.existsByEmailIgnoreCase(req.email)).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(saved);
        when(jwtUtil.generate(eq(1L), eq(req.email), eq("STUDENT"))).thenReturn("mock-jwt-token");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").value("mock-jwt-token"))
                .andExpect(jsonPath("$.user.email").value("student1@example.com"))
                .andExpect(jsonPath("$.user.role").value("STUDENT"));
    }

    @Test
    void login_success() throws Exception {
        User existing = new User();
        existing.setId(1L);
        existing.setUsername("student1");
        existing.setDisplayname("Student One");
        existing.setEmail("student1@example.com");
        existing.setPassword(encoder.encode("password123"));
        existing.setRole("STUDENT");

        Dtos.LoginRequest req = new Dtos.LoginRequest();
        req.email = "student1@example.com";
        req.password = "password123";

        when(userRepository.findByEmailIgnoreCase("student1@example.com")).thenReturn(Optional.of(existing));
        when(jwtUtil.generate(eq(1L), eq("student1@example.com"), eq("STUDENT"))).thenReturn("valid-jwt-token");

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("valid-jwt-token"))
                .andExpect(jsonPath("$.user.email").value("student1@example.com"));
    }

    @Test
    void login_wrongPassword_returns401() throws Exception {
        User existing = new User();
        existing.setId(1L);
        existing.setEmail("student1@example.com");
        existing.setPassword(encoder.encode("correctPassword"));
        existing.setRole("STUDENT");

        Dtos.LoginRequest req = new Dtos.LoginRequest();
        req.email = "student1@example.com";
        req.password = "wrongPassword";

        when(userRepository.findByEmailIgnoreCase("student1@example.com")).thenReturn(Optional.of(existing));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid email or password."));
    }
}
