import { useState, useEffect } from 'react';
import { useAuth } from '../../../../hooks/useAuth';
import { usePlatformTheme, readCachedPlatformSettings, cachePlatformSettings, broadcastPlatformSettings, defaultPlatformSettings } from '../../../app-utils';
import { PlatformSettingsFormState } from '../shared/types';

export const usePlatformSettingsForm = (enabled: boolean) => {
  const { apiFetch } = useAuth();
  const [platformForm, setPlatformForm] = useState<PlatformSettingsFormState>({ ...(defaultPlatformSettings as PlatformSettingsFormState), ...(readCachedPlatformSettings() || {}) });
  const [platformSaved, setPlatformSaved] = useState('');
  const [isLoading, setIsLoading] = useState(enabled);

  usePlatformTheme(platformForm);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    setIsLoading(true);
    apiFetch('/api/platform-settings')
      .then(async (res) => {
        if (!res || !res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!cancelled && data) {
          const nextSettings = { ...(defaultPlatformSettings as PlatformSettingsFormState), ...data };
          setPlatformForm(nextSettings);
          cachePlatformSettings(nextSettings);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const savePlatformSettings = async (message = 'تم حفظ الإعدادات بنجاح') => {
    const res = await apiFetch('/api/platform-settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(platformForm)
    });
    if (res?.ok) {
      cachePlatformSettings(platformForm);
      broadcastPlatformSettings(platformForm);
      setPlatformSaved(message);
      window.setTimeout(() => setPlatformSaved(''), 2200);
      return true;
    }
    return false;
  };

  return { platformForm, setPlatformForm, platformSaved, setPlatformSaved, savePlatformSettings, isLoading };
};