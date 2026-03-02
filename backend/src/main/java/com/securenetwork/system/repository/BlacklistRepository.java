package com.securenetwork.system.repository;

import com.securenetwork.system.entity.Blacklist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BlacklistRepository extends JpaRepository<Blacklist, Integer> {
    Optional<Blacklist> findByIpAddress(String ipAddress);
    
    @Query("SELECT b FROM Blacklist b WHERE b.severity IN ('HIGH', 'CRITICAL')")
    List<Blacklist> findCriticalEntries();
    
    boolean existsByIpAddress(String ipAddress);
    
    List<Blacklist> findBySeverity(Blacklist.Severity severity);
}
