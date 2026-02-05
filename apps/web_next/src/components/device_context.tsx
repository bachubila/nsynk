"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getOrCreateDeviceId, type NSynkDevice } from "@nsynk/api";

type DeviceContextValue = {
  device: NSynkDevice | null;
  loading: boolean;
};

const DeviceContext = createContext<DeviceContextValue | undefined>(undefined);

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [device, setDevice] = useState<NSynkDevice | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchDevice = async () => {
      try {
        const device = await getOrCreateDeviceId();
        if (!cancelled) {
          setDevice(device);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDevice();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <DeviceContext.Provider value={{ device, loading }}>
      {children}
    </DeviceContext.Provider>
  );
}

export const useDevice = () => {
  const ctx = useContext(DeviceContext);
  if (!ctx) {
    throw new Error("useDevice must be used within a DeviceProvider");
  }
  return ctx;
};
