import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import * as Updates from 'expo-updates';

export interface UpdateStatus {
  isChecking: boolean;
  isAvailable: boolean;
  isDownloading: boolean;
  isDownloaded: boolean;
  downloadProgress?: number;
  error?: string;
  updateId?: string;
  channel?: string;
  runtimeVersion?: string;
  isDev: boolean;
}

/**
 * Checks for OTA updates safely. Returns availability & optional error.
 */
export async function checkForOTAUpdate(): Promise<{ available: boolean; error?: string }> {
  if (__DEV__ || !Updates.isEnabled) {
    return {
      available: false,
      error: 'OTA updates are active in installed standalone builds (disabled in dev/Expo Go).',
    };
  }

  try {
    const check = await Updates.checkForUpdateAsync();
    if (check.isAvailable) {
      await Updates.fetchUpdateAsync();
      return { available: true };
    }
    return { available: false };
  } catch (err: any) {
    return { available: false, error: err?.message || 'Check failed' };
  }
}

/**
 * Reloads the app to immediately apply the downloaded OTA update bundle.
 */
export async function reloadAppWithUpdate(): Promise<void> {
  if (Updates.isEnabled) {
    await Updates.reloadAsync();
  }
}

/**
 * Hook to automatically check for OTA updates on launch and when returning to foreground.
 * Combines expo-updates' native useUpdates() state (which tracks ON_LOAD startup checks)
 * with foreground AppState checks so pending or downloaded updates are always surfaced.
 */
export function useAutoOTAUpdate() {
  const nativeUpdates = Updates.useUpdates();
  const [localChecking, setLocalChecking] = useState(false);
  const [localDownloading, setLocalDownloading] = useState(false);
  const [localDownloaded, setLocalDownloaded] = useState(false);
  const [localError, setLocalError] = useState<string | undefined>(undefined);

  const checkingRef = useRef(false);
  const mountedRef = useRef(true);
  const isDev = __DEV__ || !Updates.isEnabled;

  const check = useCallback(async () => {
    if (
      isDev ||
      checkingRef.current ||
      nativeUpdates.isStartupProcedureRunning ||
      nativeUpdates.isChecking ||
      nativeUpdates.isDownloading ||
      nativeUpdates.isUpdatePending
    ) {
      return;
    }

    checkingRef.current = true;
    try {
      if (mountedRef.current) {
        setLocalChecking(true);
        setLocalError(undefined);
      }

      const update = await Updates.checkForUpdateAsync();
      if (!mountedRef.current) return;

      if (update.isAvailable) {
        setLocalChecking(false);
        setLocalDownloading(true);
        await Updates.fetchUpdateAsync();
        if (!mountedRef.current) return;
        setLocalDownloading(false);
        setLocalDownloaded(true);
      } else {
        setLocalChecking(false);
      }
    } catch (err: any) {
      if (mountedRef.current) {
        setLocalChecking(false);
        setLocalDownloading(false);
        setLocalError(err?.message || 'Update check failed');
      }
    } finally {
      checkingRef.current = false;
    }
  }, [
    isDev,
    nativeUpdates.isStartupProcedureRunning,
    nativeUpdates.isChecking,
    nativeUpdates.isDownloading,
    nativeUpdates.isUpdatePending,
  ]);

  useEffect(() => {
    mountedRef.current = true;
    // Wait until expo-updates finishes its ON_LOAD startup procedure before running a manual check
    if (!nativeUpdates.isStartupProcedureRunning) {
      check();
    }

    const subscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        check();
      }
    });

    return () => {
      mountedRef.current = false;
      subscription.remove();
    };
  }, [check, nativeUpdates.isStartupProcedureRunning]);

  const isChecking = nativeUpdates.isChecking || localChecking;
  const isDownloading = nativeUpdates.isDownloading || localDownloading;
  const isDownloaded = nativeUpdates.isUpdatePending || localDownloaded;
  const isAvailable = nativeUpdates.isUpdateAvailable || isDownloading || isDownloaded;
  const error =
    localError ||
    nativeUpdates.downloadError?.message ||
    nativeUpdates.checkError?.message;

  return {
    isChecking,
    isAvailable,
    isDownloading,
    isDownloaded,
    downloadProgress: nativeUpdates.downloadProgress,
    error,
    isDev,
    channel: nativeUpdates.currentlyRunning.channel || Updates.channel || undefined,
    runtimeVersion:
      nativeUpdates.currentlyRunning.runtimeVersion || Updates.runtimeVersion || undefined,
    updateId:
      nativeUpdates.downloadedUpdate?.updateId ||
      nativeUpdates.currentlyRunning.updateId ||
      Updates.updateId ||
      undefined,
    checkNow: check,
    applyUpdate: reloadAppWithUpdate,
  };
}
