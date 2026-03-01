export type { Stash, StashWithSlug, ClipItem, Slug } from '../../packages/api/convex/types';

export interface CLIConfig {
  deviceId?: string;
  convexUrl?: string;
}

export interface CreateStashRequest {
  device_id: string;
  one_time?: boolean;
}

export interface CreateStashResponse {
  stash_id: string;
  slug: string;
}

export interface GetStashRequest {
  slug: string;
  caller_device_id: string;
}

export interface AddClipRequest {
  stash_id: string;
  clip: {
    type: 'text' | 'image' | 'document' | 'video' | 'audio';
    content?: string;
    file_size_bytes?: number;
    file_hash?: string;
    file_name?: string;
    file_url?: string;
    file_key?: string;
  };
}

export interface DeviceRegistrationResponse {
  success: boolean;
  device_id?: string;
}

export interface GetStashResponse {
  error: string | null;
  res: {
    _id: string;
    _creationTime: number;
    owner_device_id: string;
    one_time: boolean;
    slug: string | undefined;
    clips: Array<{
      _id: string;
      _creationTime: number;
      stash_id: string;
      system_clip: boolean;
      clip: {
        type: 'text' | 'image' | 'document' | 'video' | 'audio';
        content?: string;
        file_size_bytes?: number;
        file_hash?: string;
        file_name?: string;
        file_url?: string;
        file_key?: string;
      };
    }>;
    isVisitor: boolean;
  } | null;
}

export interface AddClipResponse {
  stash: {
    _id: string;
    _creationTime: number;
    owner_device_id: string;
    one_time: boolean;
  };
  clip_id: string;
}

export interface StashListItem {
  _id: string;
  _creationTime: number;
  owner_device_id: string;
  one_time: boolean;
  slug: string;
}

export interface DeviceStatusResponse {
  ready: boolean;
  device_id: string;
}