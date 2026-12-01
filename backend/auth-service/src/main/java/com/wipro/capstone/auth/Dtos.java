package com.wipro.capstone.auth;

import javax.validation.constraints.*;

public class Dtos {
    public static class RegisterRequest {
        @NotBlank public String username;
        public String displayname;
        @NotBlank @Email public String email;
        @NotBlank @Size(min = 6) public String password;
        public String phone;
        public String role; // STUDENT (default) or ADMIN
    }
    public static class LoginRequest {
        @NotBlank public String email;
        @NotBlank public String password;
    }
    public static class UserResponse {
        public Long id; public String username, displayname, email, role, phone;
        public static UserResponse of(User u) {
            UserResponse r = new UserResponse();
            r.id = u.getId(); r.username = u.getUsername(); r.displayname = u.getDisplayname();
            r.email = u.getEmail(); r.role = u.getRole(); r.phone = u.getPhone();
            return r;
        }
    }
    public static class AuthResponse {
        public String token; public UserResponse user;
        public AuthResponse(String token, UserResponse user) { this.token = token; this.user = user; }
    }
}
