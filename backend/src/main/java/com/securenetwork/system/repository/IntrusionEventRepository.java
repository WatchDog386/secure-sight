package com.securenetwork.system.repository;

import com.securenetwork.system.entity.IntrusionEvent;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface IntrusionEventRepository extends JpaRepository<IntrusionEvent, Long> {
    List<IntrusionEvent> findByEventType(String eventType);
    List<IntrusionEvent> findBySeverity(IntrusionEvent.Severity severity);
    List<IntrusionEvent> findByStatus(IntrusionEvent.EventStatus status);
    List<IntrusionEvent> findBySourceIp(String sourceIp);
    
    @Query("SELECT ie FROM IntrusionEvent ie WHERE ie.severity = :severity AND ie.status = :status ORDER BY ie.timestamp DESC")
    List<IntrusionEvent> findBySeverityAndStatus(@Param("severity") IntrusionEvent.Severity severity,
                                                  @Param("status") IntrusionEvent.EventStatus status);
    
    @Query("SELECT ie FROM IntrusionEvent ie WHERE ie.timestamp BETWEEN :start AND :end ORDER BY ie.timestamp DESC")
    List<IntrusionEvent> findByTimestampRange(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    
    @Query("SELECT COUNT(ie) FROM IntrusionEvent ie WHERE ie.sourceIp = :sourceIp AND ie.status IN ('DETECTED', 'INVESTIGATING')")
    Long countActiveBySourceIp(@Param("sourceIp") String sourceIp);
    
    Page<IntrusionEvent> findAll(Pageable pageable);
}
