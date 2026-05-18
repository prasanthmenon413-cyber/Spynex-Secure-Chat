import { db } from '@lib/db';
import { useAppStore } from '@stores/appStore';

export async function initializeApp(): Promise<void> {
  const { setInitializationStatus, setInitializationError } = useAppStore.getState();
  setInitializationStatus('booting');
  try {
    await db.open();
    setInitializationStatus('ready');
  } catch (error) {
    setInitializationError(error instanceof Error ? error.message : 'Initialization failed');
  }
}
