package com.securenetwork.system.repository;

import com.securenetwork.system.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    List<User> findByRole(User.UserRole role);
    List<User> findByStatus(User.UserStatus status);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
