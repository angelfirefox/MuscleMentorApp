'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HotspotEdit } from '@/types';

interface HotspotState {
  hotspotEdits: Record<string, HotspotEdit>;
  debugMode: boolean;
  
  updateHotspot: (muscleId: string, hotspot: HotspotEdit) => void;
  toggleDebugMode: () => void;
  resetHotspots: () => void;
}

export const useHotspotStore = create<HotspotState>()(
  persist(
    (set) => ({
      hotspotEdits: {},
      debugMode: false,
      
      updateHotspot: (muscleId, hotspot) => {
        set((state) => ({
          hotspotEdits: {
            ...state.hotspotEdits,
            [muscleId]: hotspot,
          },
        }));
      },
      
      toggleDebugMode: () => {
        set((state) => ({ debugMode: !state.debugMode }));
      },
      
      resetHotspots: () => {
        set({ hotspotEdits: {} });
      },
    }),
    {
      name: 'anatomy-trainer-hotspots',
    }
  )
);