import { writeFile, readFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { homedir } from 'os';
import type { CLIConfig } from '../types/index.js';

const CONFIG_DIR = join(homedir(), '.nsynk');
const CONFIG_FILE = join(CONFIG_DIR, 'config.json');

export class ConfigManager {
  static async getConfig(): Promise<CLIConfig> {
    try {
      const data = await readFile(CONFIG_FILE, 'utf-8');
      return JSON.parse(data);
    } catch {
      return {};
    }
  }

  static async setConfig(config: Partial<CLIConfig>): Promise<void> {
    const existing = await this.getConfig();
    const updated = { ...existing, ...config };
    
    await mkdir(CONFIG_DIR, { recursive: true });
    await writeFile(CONFIG_FILE, JSON.stringify(updated, null, 2));
  }

  static async getDeviceId(): Promise<string | undefined> {
    const config = await this.getConfig();
    return config.deviceId;
  }

  static async setDeviceId(deviceId: string): Promise<void> {
    await this.setConfig({ deviceId });
  }

  static async getConvexUrl(): Promise<string> {
    const config = await this.getConfig();
    return config.convexUrl || 'https://beloved-kudu-349.convex.cloud';
  }
}