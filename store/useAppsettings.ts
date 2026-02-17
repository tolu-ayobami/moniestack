import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppSettingsStore {
    biometricsEnabled: boolean;
    setBiometrics: (enabled: boolean) => void;
    toggleBiometrics: () => void;
}

export const useAppSettings = create<AppSettingsStore>()(
    persist(
        (set) => ({
            biometricsEnabled: false,
            setBiometrics: (enabled) => set({ biometricsEnabled: enabled }),
            toggleBiometrics: () => set((state) => ({ biometricsEnabled: !state.biometricsEnabled })),
        }),
        {
            name: 'app-settings-storage',
        }
    )
);