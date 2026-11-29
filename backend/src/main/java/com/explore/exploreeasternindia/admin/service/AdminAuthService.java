
package com.explore.exploreeasternindia.admin.service;

import com.explore.exploreeasternindia.admin.dto.AdminLoginRequest;
import com.explore.exploreeasternindia.admin.dto.AdminLoginResponse;
import com.explore.exploreeasternindia.security.JwtService;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AdminAuthService(
            AuthenticationManager authenticationManager,
            JwtService jwtService
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    public AdminLoginResponse login(AdminLoginRequest request) {

        // Authenticate admin credentials
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.username(),
                        request.password()
                )
        );

        // Verify ADMIN authority explicitly
        boolean isAdmin = authentication.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .anyMatch("ROLE_ADMIN"::equals);

        if (!isAdmin) {
            throw new BadCredentialsException("Admin access required");
        }

        String username = authentication.getName();
        String role = "ROLE_ADMIN";

        // Generate JWT token
        String token = jwtService.generateToken(username, role);

        return new AdminLoginResponse(
                token,
                "Bearer",
                username,
                role
        );
    }
}
