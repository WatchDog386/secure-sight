package com.securenetwork.system.packet;

import com.securenetwork.system.service.NetworkLogService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Service;

import java.util.Queue;
import java.util.UUID;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Packet Capture Service using Pcap4J
 * Captures real-time network packets and converts them to NetworkPacket objects
 * Note: Pcap4J requires native libpcap library to be installed
 */
@Slf4j
@Service
@ConditionalOnProperty(name = "app.packet-capture.enabled", havingValue = "true", matchIfMissing = false)
public class PacketCaptureService {

    @Autowired(required = false)
    private NetworkLogService networkLogService;

    private Queue<NetworkPacket> captureQueue = new ConcurrentLinkedQueue<>();
    private AtomicBoolean isCapturing = new AtomicBoolean(false);

    /**
     * Start packet capture on a specific network interface
     * In production, this would use Pcap4J's PcapHandle
     */
    public void startCapture(String interfaceName) {
        if (isCapturing.getAndSet(true)) {
            log.warn("Packet capture is already running");
            return;
        }

        try {
            log.info("Starting packet capture on interface: {}", interfaceName);
            // TODO: Implement actual Pcap4J packet capture
            // This would use PcapNetworkInterface and PcapHandle
            // For now, we provide a mock implementation
            startMockCapture();
        } catch (Exception e) {
            log.error("Failed to start packet capture", e);
            isCapturing.set(false);
        }
    }

    /**
     * Stop packet capture
     */
    public void stopCapture() {
        isCapturing.set(false);
        log.info("Packet capture stopped");
    }

    /**
     * Process captured packets
     * This method would be called in a separate thread
     */
    public void processCaptureQueue() {
        Thread processingThread = new Thread(() -> {
            while (isCapturing.get()) {
                try {
                    NetworkPacket packet = captureQueue.poll();
                    if (packet != null && networkLogService != null) {
                        networkLogService.saveLog(packet.toNetworkLog());
                        log.debug("Processed and stored packet: {} -> {}", 
                            packet.getSourceIP(), packet.getDestinationIP());
                    }
                    Thread.sleep(100); // Prevent busy-waiting
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    break;
                } catch (Exception e) {
                    log.error("Error processing captured packet", e);
                }
            }
        });
        processingThread.setDaemon(true);
        processingThread.start();
    }

    /**
     * Mock packet capture for testing without actual pcap library
     */
    private void startMockCapture() {
        Thread captureThread = new Thread(() -> {
            String[] protocols = {"TCP", "UDP", "ICMP", "DNS", "HTTP", "HTTPS"};
            int counter = 0;

            while (isCapturing.get()) {
                try {
                    // Generate mock packets
                    int sourceOctet = (counter % 256);
                    int destOctet = ((counter + 1) % 256);
                    
                    NetworkPacket packet = NetworkPacket.builder()
                            .packetId(UUID.randomUUID().toString())
                            .sourceIP("192.168.1." + sourceOctet)
                            .destinationIP("10.0.0." + destOctet)
                            .protocol(protocols[counter % protocols.length])
                            .sourcePort(40000 + (counter % 25000))
                            .destinationPort(80 + (counter % 1000))
                            .size(64 + (counter % 1400))
                            .timestamp(System.currentTimeMillis())
                            .payload(new byte[]{(byte) counter})
                            .build();

                    captureQueue.offer(packet);
                    counter++;
                    Thread.sleep(500); // Mock capture interval
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    break;
                }
            }
        });
        captureThread.setDaemon(true);
        captureThread.setName("PacketCaptureThread");
        captureThread.start();
        
        // Start processing thread
        processCaptureQueue();
    }

    public boolean isCapturing() {
        return isCapturing.get();
    }

    public long getQueueSize() {
        return captureQueue.size();
    }
}
