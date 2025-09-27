'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WorkoutExercise, WorkoutHistory } from '@/types';

interface WorkoutState {
  currentPlan: WorkoutExercise[];
  history: WorkoutHistory[];
  isWorkoutActive: boolean;
  workoutStartTime: number | null;
  
  // Plan actions
  addToPlan: (exercise: Omit<WorkoutExercise, 'id' | 'completed'>) => void;
  removeFromPlan: (id: string) => void;
  updatePlanExercise: (id: string, updates: Partial<WorkoutExercise>) => void;
  clearPlan: () => void;
  
  // Workout actions
  startWorkout: () => void;
  finishWorkout: () => void;
  toggleExerciseComplete: (id: string) => void;
  
  // History actions
  addToHistory: (workout: Omit<WorkoutHistory, 'id'>) => void;
  removeFromHistory: (id: string) => void;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      currentPlan: [],
      history: [],
      isWorkoutActive: false,
      workoutStartTime: null,
      
      addToPlan: (exercise) => {
        set((state) => ({
          currentPlan: [
            ...state.currentPlan,
            {
              ...exercise,
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
              completed: false,
            },
          ],
        }));
      },
      
      removeFromPlan: (id) => {
        set((state) => ({
          currentPlan: state.currentPlan.filter((ex) => ex.id !== id),
        }));
      },
      
      updatePlanExercise: (id, updates) => {
        set((state) => ({
          currentPlan: state.currentPlan.map((ex) =>
            ex.id === id ? { ...ex, ...updates } : ex
          ),
        }));
      },
      
      clearPlan: () => {
        set({ currentPlan: [], isWorkoutActive: false, workoutStartTime: null });
      },
      
      startWorkout: () => {
        set({ isWorkoutActive: true, workoutStartTime: Date.now() });
      },
      
      finishWorkout: () => {
        const state = get();
        if (state.currentPlan.length > 0 && state.workoutStartTime) {
          const duration = Date.now() - state.workoutStartTime;
          const completedExercises = state.currentPlan.filter(ex => ex.completed);
          
          if (completedExercises.length > 0) {
            const workout: Omit<WorkoutHistory, 'id'> = {
              date: new Date().toISOString(),
              duration,
              totalVolume: completedExercises.reduce((total, ex) => {
                const weight = ex.weight || 0;
                const sets = ex.sets;
                const repsNum = parseInt(ex.reps.split('–')[0] || '0');
                return total + (weight * sets * repsNum);
              }, 0),
              exercises: completedExercises.map(ex => ({
                muscleId: ex.muscleId,
                exerciseName: ex.exerciseName,
                sets: Array(ex.sets).fill({
                  reps: parseInt(ex.reps.split('–')[0] || '0'),
                  weight: ex.weight,
                }),
                notes: ex.notes,
              })),
            };
            
            state.addToHistory(workout);
          }
        }
        
        set({
          isWorkoutActive: false,
          workoutStartTime: null,
          currentPlan: [],
        });
      },
      
      toggleExerciseComplete: (id) => {
        set((state) => ({
          currentPlan: state.currentPlan.map((ex) =>
            ex.id === id ? { ...ex, completed: !ex.completed } : ex
          ),
        }));
      },
      
      addToHistory: (workout) => {
        set((state) => ({
          history: [
            {
              ...workout,
              id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            },
            ...state.history,
          ],
        }));
      },
      
      removeFromHistory: (id) => {
        set((state) => ({
          history: state.history.filter((w) => w.id !== id),
        }));
      },
    }),
    {
      name: 'anatomy-trainer-storage',
    }
  )
);