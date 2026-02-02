import { getContext, setContext } from "svelte";

export const DEVICE_CTX = Symbol("device");

export function setDeviceId(deviceId: string) {
  setContext(DEVICE_CTX, deviceId);
}

export function getDeviceId(): string {
  const deviceId = getContext<string | undefined>(DEVICE_CTX);
  if (!deviceId) {
    throw new Error("Device ID not available in context");
  }
  return deviceId;
}
