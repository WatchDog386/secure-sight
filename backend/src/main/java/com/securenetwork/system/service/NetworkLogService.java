package com.securenetwork.system.service;

import com.securenetwork.system.dto.NetworkLogDTO;
import com.securenetwork.system.entity.NetworkLog;
import com.securenetwork.system.repository.NetworkLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NetworkLogService {

    @Autowired
    private NetworkLogRepository networkLogRepository;

    public NetworkLogDTO saveLog(NetworkLog networkLog) {
        NetworkLog saved = networkLogRepository.save(networkLog);
        return NetworkLogDTO.fromEntity(saved);
    }

    public List<NetworkLogDTO> getLogsBySourceIp(String sourceIp) {
        return networkLogRepository.findBySourceIp(sourceIp)
                .stream()
                .map(NetworkLogDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<NetworkLogDTO> getLogsByDestinationIp(String destinationIp) {
        return networkLogRepository.findByDestinationIp(destinationIp)
                .stream()
                .map(NetworkLogDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<NetworkLogDTO> getLogsByProtocol(String protocol) {
        return networkLogRepository.findByProtocol(protocol)
                .stream()
                .map(NetworkLogDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<NetworkLogDTO> getLogsByTimeRange(LocalDateTime start, LocalDateTime end) {
        return networkLogRepository.findByTimestampRange(start, end)
                .stream()
                .map(NetworkLogDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<NetworkLogDTO> getAbnormalSizePackets(Integer minSize) {
        return networkLogRepository.findByPacketSizeGreaterThan(minSize)
                .stream()
                .map(NetworkLogDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public Page<NetworkLogDTO> getAllLogs(Pageable pageable) {
        return networkLogRepository.findAll(pageable)
                .map(NetworkLogDTO::fromEntity);
    }

    public long getTotalLogsCount() {
        return networkLogRepository.count();
    }
}
