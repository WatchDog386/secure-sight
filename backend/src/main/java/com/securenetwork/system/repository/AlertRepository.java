package com.securenetwork.system.repository;

import com.securenetwork.system.entity.Alert;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByIsReadFalse();
    List<Alert> findByResolvedFalse();
    List<Alert> findBySeverity(Alert.AlertSeverity severity);
    List<Alert> findByAlertType(Alert.AlertType alertType);
    
    @Query("SELECT a FROM Alert a WHERE a.isRead = false AND a.resolved = false ORDER BY a.timestamp DESC")
    List<Alert> findUnreadAndUnresolvedAlerts();
    
    @Query("SELECT a FROM Alert a WHERE a.timestamp BETWEEN :start AND :end ORDER BY a.timestamp DESC")
    List<Alert> findByTimestampRange(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    
    @Query("SELECT COUNT(a) FROM Alert a WHERE a.severity = :severity AND a.resolved = false")
    Long countBySeverityAndNotResolved(@Param("severity") Alert.AlertSeverity severity);
    
    Page<Alert> findAll(Pageable pageable);
}
