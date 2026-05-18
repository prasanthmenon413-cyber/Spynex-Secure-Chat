import Dexie, { type Table } from 'dexie';

import { env } from '@lib/env';
import type {
  LocalAccountRecord,
  LocalConversationRecord,
  LocalDeviceRecord,
  LocalMessageRecord,
  LocalSettingRecord,
} from '@types';

export const qyvexSchema = {
  accounts: '&id, publicKey, updatedAt',
  conversations: '&id, accountId, updatedAt',
  messages: '&id, conversationId, senderKey, receivedAt',
  devices: '&id, accountId, publicKey, trustedAt',
  settings: '&key, updatedAt',
} as const;

export class QyvexDatabase extends Dexie {
  accounts!: Table<LocalAccountRecord, string>;
  conversations!: Table<LocalConversationRecord, string>;
  messages!: Table<LocalMessageRecord, string>;
  devices!: Table<LocalDeviceRecord, string>;
  settings!: Table<LocalSettingRecord, string>;

  constructor(databaseName: string) {
    super(databaseName);
    this.version(1).stores(qyvexSchema);
  }
}

export const db = new QyvexDatabase(env.databaseName);
