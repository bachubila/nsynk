import type { 
  CLIConfig, 
  CreateStashRequest, 
  CreateStashResponse, 
  GetStashRequest, 
  AddClipRequest, 
  DeviceRegistrationResponse,
  GetStashResponse,
  AddClipResponse,
  StashListItem,
  DeviceStatusResponse
} from '../types/index.js';

export class ConvexClient {
  private baseUrl: string;
  private deviceId?: string;

  constructor(config: CLIConfig) {
    this.baseUrl = config.convexUrl || 'https://beloved-kudu-349.convex.cloud';
    this.deviceId = config.deviceId;
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  async registerDevice(deviceId: string): Promise<DeviceRegistrationResponse> {
    return this.makeRequest<DeviceRegistrationResponse>('/api/cli/device/register', {
      method: 'POST',
      body: JSON.stringify({ device_id: deviceId }),
    });
  }

  async checkDeviceStatus(deviceId: string): Promise<DeviceStatusResponse> {
    return this.makeRequest<DeviceStatusResponse>(`/api/device/${deviceId}`);
  }

  async createStash(request: CreateStashRequest): Promise<CreateStashResponse> {
    return this.makeRequest<CreateStashResponse>('/api/cli/stash/create', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getStash(slug: string): Promise<GetStashResponse> {
    if (!this.deviceId) {
      throw new Error('Device ID not set. Please run auth first.');
    }

    return this.makeRequest<GetStashResponse>(`/api/cli/stash/${slug}?device_id=${this.deviceId}`);
  }

  async addClip(stashId: string, clip: AddClipRequest['clip']): Promise<AddClipResponse> {
    return this.makeRequest<AddClipResponse>('/api/cli/clip/add', {
      method: 'POST',
      body: JSON.stringify({ stash_id: stashId, clip }),
    });
  }

  async listStashes(): Promise<StashListItem[]> {
    if (!this.deviceId) {
      throw new Error('Device ID not set. Please run auth first.');
    }

    return this.makeRequest<StashListItem[]>(`/api/cli/stashes?device_id=${this.deviceId}`);
  }

  setDeviceId(deviceId: string): void {
    this.deviceId = deviceId;
  }

  getDeviceId(): string | undefined {
    return this.deviceId;
  }
}
