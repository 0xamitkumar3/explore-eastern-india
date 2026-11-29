
package com.explore.exploreeasternindia.admin.service;

import com.explore.exploreeasternindia.admin.entity.Admin;
import com.explore.exploreeasternindia.admin.repository.AdminRepository;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class AdminDetailsService implements UserDetailsService {

    private final AdminRepository adminRepository;

    public AdminDetailsService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        Admin admin = adminRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException("Admin not found")
                );

        String role = admin.getRole();

        if (role == null || role.isBlank()) {
            throw new IllegalStateException(
                    "Admin role is missing in the database"
            );
        }

        // Support both ADMIN and ROLE_ADMIN formats.
        if (!role.startsWith("ROLE_")) {
            role = "ROLE_" + role;
        }

        return User.builder()
                .username(admin.getUsername())
                .password(admin.getPassword())
                .authorities(role)
                .disabled(!admin.isEnabled())
                .build();
    }
}
