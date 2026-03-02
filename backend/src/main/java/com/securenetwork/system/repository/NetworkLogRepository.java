package com.securenetwork.system.repository;

import com.securenetwork.system.entity.NetworkLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NetworkLogRepository extends JpaRepository<NetworkLog, Long> {
    List<NetworkLog> findBySourceIp(String sourceIp);
    List<NetworkLog> findByDestinationIp(String destinationIp);
    List<NetworkLog> findByProtocol(String protocol);
    
    @Query("SELECT nl FROM NetworkLog nl WHERE nl.timestamp BETWEEN :start AND :end ORDER BY nl.timestamp DESC")
    List<NetworkLog> findByTimestampRange(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
    
    @Query("SELECT nl FROM NetworkLog nl WHERE nl.sourceIp = :sourceIp AND nl.timestamp BETWEEN :start AND :end ORDER BY nl.timestamp DESC")
    List<NetworkLog> findBySourceIpAndTimestampRange(@Param("sourceIp") String sourceIp, 
                                                      @Param("start") LocalDateTime start, 
                                                      @Param("end") LocalDateTime end);
    
    Page<NetworkLog> findAll(Pageable pageable);
    
    @Query("SELECT nl FROM NetworkLog nl WHERE nl.packetSize > :minSize")
    List<NetworkLog> findByPacketSizeGreaterThan(@Param("minSize") Integer minSize);
}
