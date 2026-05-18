export interface LocalAccountRecord {
  id: string;
  publicKey: string;
  createdAt: number;
  updatedAt: number;
}

export interface LocalConversationRecord {
  id: string;
  accountId: string;
  createdAt: number;
  updatedAt: number;
}

export interface LocalMessageRecord {
  id: string;
  conversationId: string;
  senderKey: string;
  ciphertext: Uint8Array;
  receivedAt: number;
}

export interface LocalDeviceRecord {
  id: string;
  accountId: string;
  label: string;
  publicKey: string;
  trustedAt: number | null;
}

export interface LocalSettingRecord {
  key: string;
  value: string;
  updatedAt: number;
}
