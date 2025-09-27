export interface Exercise {
  name: string;
  equipment: 'Bodyweight' | 'Dumbbell' | 'Barbell' | 'Cable' | 'Machine';
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  cues?: string[];
  defaultPrescription: {
    sets: number;
    reps: string;
  };
}

export interface Muscle {
  id: string;
  label: string;
  side: 'front' | 'back' | 'both';
  hotspot: {
    x: number;
    y: number;
    w: number;
    h: number;
    shape?: 'circle' | 'ellipse';
  };
  exercises: Exercise[];
  notes: string;
}

export interface WorkoutExercise {
  id: string;
  muscleId: string;
  exerciseName: string;
  sets: number;
  reps: string;
  weight?: number;
  rest?: number;
  notes?: string;
  completed?: boolean;
}

export interface WorkoutHistory {
  id: string;
  date: string;
  exercises: Array<{
    muscleId: string;
    exerciseName: string;
    sets: Array<{
      reps: number;
      weight?: number;
    }>;
    notes?: string;
  }>;
  duration?: number;
  totalVolume: number;
}

export interface HotspotEdit {
  x: number;
  y: number;
  w: number;
  h: number;
  shape?: 'circle' | 'ellipse';
}