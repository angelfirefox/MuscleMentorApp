import { Muscle } from '@/types';

export const muscles: Muscle[] = [
  {
    id: 'chest',
    label: 'Chest (Pectoralis Major/Minor)',
    side: 'front',
    hotspot: { x: 50, y: 52, w: 8, h: 6, shape: 'ellipse' },
    exercises: [
      {
        name: 'Push-Up',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Hands under shoulders', 'Elbows ~45°', 'Brace core'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Flat Barbell Bench Press',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        cues: ['Scapular retraction', 'Feet planted', 'Controlled tempo'],
        defaultPrescription: { sets: 3, reps: '5–8' }
      },
      {
        name: 'Cable Fly',
        equipment: 'Cable',
        difficulty: 'Intermediate',
        cues: ['Slight bend in elbows', 'Focus on squeeze', 'Controlled negative'],
        defaultPrescription: { sets: 3, reps: '10–15' }
      }
    ],
    notes: 'Primary horizontal pressing muscle group. Essential for pushing movements.'
  },
  {
    id: 'deltoid_left',
    label: 'Left Deltoid (Shoulder)',
    side: 'front',
    hotspot: { x: 25, y: 45, w: 6, h: 6, shape: 'circle' },
    exercises: [
      {
        name: 'Overhead Press',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        cues: ['Core tight', 'Press straight up', 'Full lockout'],
        defaultPrescription: { sets: 3, reps: '6–10' }
      },
      {
        name: 'Lateral Raise',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Slight forward lean', 'Lead with pinkies', 'Control the weight'],
        defaultPrescription: { sets: 3, reps: '12–15' }
      }
    ],
    notes: 'Three-headed shoulder muscle responsible for arm abduction and overhead movements.'
  },
  {
    id: 'deltoid_right',
    label: 'Right Deltoid (Shoulder)',
    side: 'front',
    hotspot: { x: 75, y: 45, w: 6, h: 6, shape: 'circle' },
    exercises: [
      {
        name: 'Overhead Press',
        equipment: 'Barbell',
        difficulty: 'Intermediate',
        cues: ['Core tight', 'Press straight up', 'Full lockout'],
        defaultPrescription: { sets: 3, reps: '6–10' }
      },
      {
        name: 'Lateral Raise',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Slight forward lean', 'Lead with pinkies', 'Control the weight'],
        defaultPrescription: { sets: 3, reps: '12–15' }
      }
    ],
    notes: 'Three-headed shoulder muscle responsible for arm abduction and overhead movements.'
  },
  {
    id: 'biceps_left',
    label: 'Left Biceps',
    side: 'front',
    hotspot: { x: 78, y: 58, w: 5, h: 7, shape: 'ellipse' },
    exercises: [
      {
        name: 'Barbell Curl',
        equipment: 'Barbell',
        difficulty: 'Beginner',
        cues: ['Elbows at sides', 'Full range of motion', 'Control the negative'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Hammer Curl',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Neutral grip', 'Keep elbows still', 'Squeeze at top'],
        defaultPrescription: { sets: 3, reps: '10–15' }
      }
    ],
    notes: 'Primary elbow flexor. Important for pulling movements and arm aesthetics.'
  },
  {
    id: 'biceps_right',
    label: 'Right Biceps',
    side: 'front',
    hotspot: { x: 22, y: 58, w: 5, h: 7, shape: 'ellipse' },
    exercises: [
      {
        name: 'Barbell Curl',
        equipment: 'Barbell',
        difficulty: 'Beginner',
        cues: ['Elbows at sides', 'Full range of motion', 'Control the negative'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Hammer Curl',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Neutral grip', 'Keep elbows still', 'Squeeze at top'],
        defaultPrescription: { sets: 3, reps: '10–15' }
      }
    ],
    notes: 'Primary elbow flexor. Important for pulling movements and arm aesthetics.'
  },
  {
    id: 'abs',
    label: 'Abdominals (Core)',
    side: 'front',
    hotspot: { x: 50, y: 68, w: 7, h: 12, shape: 'ellipse' },
    exercises: [
      {
        name: 'Plank',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Straight line', 'Breathe normally', 'Engage glutes'],
        defaultPrescription: { sets: 3, reps: '30-60s' }
      },
      {
        name: 'Dead Bug',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Press lower back down', 'Slow and controlled', 'Opposite arm/leg'],
        defaultPrescription: { sets: 3, reps: '10 each side' }
      },
      {
        name: 'Hanging Leg Raise',
        equipment: 'Bodyweight',
        difficulty: 'Advanced',
        cues: ['Control the swing', 'Lift knees to chest', 'Lower slowly'],
        defaultPrescription: { sets: 3, reps: '8–15' }
      }
    ],
    notes: 'Core stabilizers essential for spinal health and athletic performance.'
  },
  {
    id: 'quads_left',
    label: 'Left Quadriceps',
    side: 'front',
    hotspot: { x: 57, y: 85, w: 5, h: 10, shape: 'ellipse' },
    exercises: [
      {
        name: 'Squat',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Chest up', 'Knees track over toes', 'Hip hinge first'],
        defaultPrescription: { sets: 3, reps: '10–15' }
      },
      {
        name: 'Bulgarian Split Squat',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        cues: ['Front foot planted', 'Straight torso', 'Control the descent'],
        defaultPrescription: { sets: 3, reps: '8–12 each leg' }
      }
    ],
    notes: 'Primary knee extensors. Essential for jumping, running, and leg strength.'
  },
  {
    id: 'quads_right',
    label: 'Right Quadriceps',
    side: 'front',
    hotspot: { x: 43, y: 85, w: 5, h: 10, shape: 'ellipse' },
    exercises: [
      {
        name: 'Squat',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Chest up', 'Knees track over toes', 'Hip hinge first'],
        defaultPrescription: { sets: 3, reps: '10–15' }
      },
      {
        name: 'Bulgarian Split Squat',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        cues: ['Front foot planted', 'Straight torso', 'Control the descent'],
        defaultPrescription: { sets: 3, reps: '8–12 each leg' }
      }
    ],
    notes: 'Primary knee extensors. Essential for jumping, running, and leg strength.'
  },
  {
    id: 'traps',
    label: 'Trapezius (Upper Back)',
    side: 'back',
    hotspot: { x: 45, y: 32, w: 14, h: 10, shape: 'ellipse' },
    exercises: [
      {
        name: 'Shrug',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Straight up and down', 'Hold at top', 'Slow negative'],
        defaultPrescription: { sets: 3, reps: '12–15' }
      },
      {
        name: 'Face Pull',
        equipment: 'Cable',
        difficulty: 'Intermediate',
        cues: ['Pull to face level', 'Squeeze shoulder blades', 'External rotation'],
        defaultPrescription: { sets: 3, reps: '12–15' }
      }
    ],
    notes: 'Upper back muscle important for posture and shoulder stability.'
  },
  {
    id: 'lats_left',
    label: 'Left Latissimus Dorsi',
    side: 'back',
    hotspot: { x: 60, y: 50, w: 10, h: 15, shape: 'ellipse' },
    exercises: [
      {
        name: 'Pull-Up',
        equipment: 'Bodyweight',
        difficulty: 'Advanced',
        cues: ['Full hang', 'Chest to bar', 'Control descent'],
        defaultPrescription: { sets: 3, reps: '5–10' }
      },
      {
        name: 'Lat Pulldown',
        equipment: 'Machine',
        difficulty: 'Intermediate',
        cues: ['Lean back slightly', 'Pull to chest', 'Squeeze lats'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      }
    ],
    notes: 'Large back muscle responsible for pulling movements and V-taper.'
  },
  {
    id: 'lats_right',
    label: 'Right Latissimus Dorsi',
    side: 'back',
    hotspot: { x: 30, y: 50, w: 10, h: 15, shape: 'ellipse' },
    exercises: [
      {
        name: 'Pull-Up',
        equipment: 'Bodyweight',
        difficulty: 'Advanced',
        cues: ['Full hang', 'Chest to bar', 'Control descent'],
        defaultPrescription: { sets: 3, reps: '5–10' }
      },
      {
        name: 'Lat Pulldown',
        equipment: 'Machine',
        difficulty: 'Intermediate',
        cues: ['Lean back slightly', 'Pull to chest', 'Squeeze lats'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      }
    ],
    notes: 'Large back muscle responsible for pulling movements and V-taper.'
  },
  {
    id: 'triceps_left',
    label: 'Left Triceps',
    side: 'back',
    hotspot: { x: 75, y: 38, w: 6, h: 8, shape: 'ellipse' },
    exercises: [
      {
        name: 'Dips',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        cues: ['Lean forward slightly', 'Full range', 'Control the movement'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Close-Grip Push-Up',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Hands close together', 'Elbows close to body', 'Full extension'],
        defaultPrescription: { sets: 3, reps: '8–15' }
      }
    ],
    notes: 'Primary elbow extensor. Important for pushing movements and arm size.'
  },
  {
    id: 'triceps_right',
    label: 'Right Triceps',
    side: 'back',
    hotspot: { x: 19, y: 38, w: 6, h: 8, shape: 'ellipse' },
    exercises: [
      {
        name: 'Dips',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        cues: ['Lean forward slightly', 'Full range', 'Control the movement'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Close-Grip Push-Up',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Hands close together', 'Elbows close to body', 'Full extension'],
        defaultPrescription: { sets: 3, reps: '8–15' }
      }
    ],
    notes: 'Primary elbow extensor. Important for pushing movements and arm size.'
  },
  {
    id: 'glutes',
    label: 'Glutes (Gluteus Maximus)',
    side: 'back',
    hotspot: { x: 45, y: 68, w: 12, h: 10, shape: 'ellipse' },
    exercises: [
      {
        name: 'Hip Thrust',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Squeeze glutes at top', 'Full hip extension', 'Pause at top'],
        defaultPrescription: { sets: 3, reps: '12–20' }
      },
      {
        name: 'Single-Leg Glute Bridge',
        equipment: 'Bodyweight',
        difficulty: 'Intermediate',
        cues: ['One foot planted', 'Drive through heel', 'Level hips'],
        defaultPrescription: { sets: 3, reps: '10–15 each leg' }
      }
    ],
    notes: 'Powerful hip extensor. Essential for posture, power, and injury prevention.'
  },
  {
    id: 'hams_left',
    label: 'Left Hamstrings',
    side: 'back',
    hotspot: { x: 55, y: 82, w: 8, h: 12, shape: 'ellipse' },
    exercises: [
      {
        name: 'Romanian Deadlift',
        equipment: 'Dumbbell',
        difficulty: 'Intermediate',
        cues: ['Hinge at hips', 'Keep knees soft', 'Feel stretch in hamstrings'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Nordic Curl',
        equipment: 'Bodyweight',
        difficulty: 'Advanced',
        cues: ['Control the descent', 'Use hands for assistance', 'Focus on eccentric'],
        defaultPrescription: { sets: 3, reps: '3–8' }
      }
    ],
    notes: 'Primary knee flexors and hip extensors. Important for running and injury prevention.'
  },
  {
    id: 'hams_right',
    label: 'Right Hamstrings',
    side: 'back',
    hotspot: { x: 37, y: 82, w: 8, h: 12, shape: 'ellipse' },
    exercises: [
      {
        name: 'Romanian Deadlift',
        equipment: 'Dumbbell',
        difficulty: 'Intermediate',
        cues: ['Hinge at hips', 'Keep knees soft', 'Feel stretch in hamstrings'],
        defaultPrescription: { sets: 3, reps: '8–12' }
      },
      {
        name: 'Nordic Curl',
        equipment: 'Bodyweight',
        difficulty: 'Advanced',
        cues: ['Control the descent', 'Use hands for assistance', 'Focus on eccentric'],
        defaultPrescription: { sets: 3, reps: '3–8' }
      }
    ],
    notes: 'Primary knee flexors and hip extensors. Important for running and injury prevention.'
  }
  ,
  {
    id: 'neck',
    label: 'Neck',
    side: 'front',
    hotspot: { x: 50, y: 28, w: 4, h: 4, shape: 'circle' },
    exercises: [
      {
        name: 'Neck Stretch',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Gentle movements', 'Hold stretch', 'No sudden movements'],
        defaultPrescription: { sets: 3, reps: '10-15s hold' }
      }
    ],
    notes: 'Neck muscles supporting head position and movement.'
  },
  {
    id: 'forearms_left',
    label: 'Left Forearms',
    side: 'front',
    hotspot: { x: 78, y: 70, w: 4, h: 8, shape: 'ellipse' },
    exercises: [
      {
        name: 'Wrist Curl',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Full range of motion', 'Control the weight', 'Focus on squeeze'],
        defaultPrescription: { sets: 3, reps: '12-15' }
      }
    ],
    notes: 'Forearm muscles for grip strength and wrist stability.'
  },
  {
    id: 'forearms_right',
    label: 'Right Forearms',
    side: 'front',
    hotspot: { x: 22, y: 70, w: 4, h: 8, shape: 'ellipse' },
    exercises: [
      {
        name: 'Wrist Curl',
        equipment: 'Dumbbell',
        difficulty: 'Beginner',
        cues: ['Full range of motion', 'Control the weight', 'Focus on squeeze'],
        defaultPrescription: { sets: 3, reps: '12-15' }
      }
    ],
    notes: 'Forearm muscles for grip strength and wrist stability.'
  },
  {
    id: 'calves_left',
    label: 'Left Calves',
    side: 'both',
    hotspot: { x: 57, y: 93, w: 3, h: 5, shape: 'ellipse' },
    exercises: [
      {
        name: 'Calf Raise',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Rise up on toes', 'Full extension', 'Control the descent'],
        defaultPrescription: { sets: 3, reps: '15-20' }
      }
    ],
    notes: 'Calf muscles for plantar flexion and lower leg power.'
  },
  {
    id: 'calves_right',
    label: 'Right Calves',
    side: 'both',
    hotspot: { x: 40, y: 93, w: 3, h: 5, shape: 'ellipse' },
    exercises: [
      {
        name: 'Calf Raise',
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        cues: ['Rise up on toes', 'Full extension', 'Control the descent'],
        defaultPrescription: { sets: 3, reps: '15-20' }
      }
    ],
    notes: 'Calf muscles for plantar flexion and lower leg power.'
  }
];