import Dexie, { type Table } from 'dexie';

export interface CachedMessage {
  id: string;
  conversationId: string;
  senderId: string;
  ciphertext: Uint8Array;
  nonce: Uint8Array;
  createdAt: number;
}

export interface CachedConversation {
  id: string;
  title: string;
  lastMessageAt: number;
  unreadCount: number;
}

export interface CachedKeyEntry {
  id: string;
  scope: string;
  material: Uint8Array;
  createdAt: number;
}

class SpynexDB extends Dexie {
  messages!: Table<CachedMessage, string>;
  conversations!: Table<CachedConversation, string>;
  keys!: Table<CachedKeyEntry, string>;

  constructor() {
    super('spynex');
    this.version(1).stores({
      messages: 'id, conversationId, createdAt',
      conversations: 'id, lastMessageAt',
      keys: 'id, scope',
    });
  }
}

export const db = new SpynexDB();
