import { create } from 'zustand';

export type NetworkStatus = 'unknown' | 'online' | 'offline' | 'degraded';

interface NetworkState {
  status: NetworkStatus;
  relayLatencyMs: number | null;
  lastCheckedAt: number | null;
  setNetworkStatus: (status: NetworkStatus) => void;
  setRelayLatency: (latencyMs: number | null) => void;
}

export const useNetworkStore = create<NetworkState>((set) => ({
  status: 'unknown',
  relayLatencyMs: null,
  lastCheckedAt: null,
  setNetworkStatus: (status) => set({ status, lastCheckedAt: Date.now() }),
  setRelayLatency: (relayLatencyMs) => set({ relayLatencyMs }),
}));
