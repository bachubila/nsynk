export interface StashWithSlug {
  _id: string;
  owner_device_id: string;
  one_time: boolean;
  _creationTime: number;
  slug?: string;
}

export interface ClipItem {
  _id: string;
  stash_id: string;
  clip: {
    type: "text" | "image" | "document" | "video" | "audio";
    content?: string;
    file_size_bytes?: number;
    file_url?: string;
    file_key?: string;
  };
  _creationTime: number;
}

export interface StashWithClips extends StashWithSlug {
  clips?: ClipItem[];
}

export interface Message {
  id: string;
  type: "system" | "user" | "assistant";
  content: string;
  timestamp: Date;
  clipType?: "text" | "image" | "document" | "video" | "audio";
  fileName?: string;
}
