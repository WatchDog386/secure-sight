package com.securenetwork.system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDTO {
    private Long activeThreats;
    private Long packetsAnalyzed;
    private Long vulnerabilitiesCount;
    private Long systemsProtected;
    private Long criticalAlerts;
    private Long totalUsers;
}
