# Anatomy Trainer - Personal Fitness App

A comprehensive, client-side personal fitness application featuring interactive anatomy exploration, exercise browsing, workout planning, and history tracking.

## Features

- **Interactive Anatomy Explorer**: Click on muscle groups to explore exercises with detailed form cues
- **Exercise Browser**: Search and filter exercises by muscle group, equipment, and difficulty
- **Workout Planner**: Build custom workouts with sets, reps, weights, and notes
- **Workout History**: Track completed workouts with volume calculations
- **Debug Mode**: Adjust hotspot positions for anatomy image customization
- **Offline First**: All data stored locally with localStorage persistence

## Tech Stack

- Next.js 13+ (App Router) with TypeScript
- Tailwind CSS for styling
- shadcn/ui component library
- Zustand for state management
- Lucide React for icons

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Replacing the Anatomy Image

1. Replace `/public/anatomy.png` with your own anatomy diagram
2. The image should show both front and back views (or create separate images)
3. Use Debug Mode to adjust hotspot positions:
   - Enable Debug Mode from the anatomy explorer
   - Click and drag hotspot boxes to reposition them
   - Changes are automatically saved to localStorage

### Adding New Muscles/Exercises

Edit `/data/muscles.ts` to add new muscle groups or exercises:

```typescript
{
  id: 'new_muscle',
  label: 'New Muscle Group',
  side: 'front', // 'front', 'back', or 'both'
  hotspot: { x: 50, y: 30, w: 8, h: 10 }, // percentage values
  exercises: [
    {
      name: 'Exercise Name',
      equipment: 'Bodyweight', // 'Bodyweight', 'Dumbbell', 'Barbell', 'Cable', 'Machine'
      difficulty: 'Beginner', // optional: 'Beginner', 'Intermediate', 'Advanced'
      cues: ['Form cue 1', 'Form cue 2'], // optional
      defaultPrescription: { sets: 3, reps: '8–12' }
    }
  ],
  notes: 'Description of the muscle group'
}
```

### Adjusting Hotspots

Hotspots use percentage-based coordinates:
- `x`, `y`: Position from top-left corner (0-100%)
- `w`, `h`: Width and height (0-100%)

Use Debug Mode for visual adjustment, or edit the coordinates directly in `/data/muscles.ts`.

## App Structure

```
├── app/                    # Next.js app router pages
├── components/            # React components
├── data/                  # Static data (muscles, exercises)
├── store/                 # Zustand stores
├── types/                 # TypeScript interfaces
├── lib/                   # Utility functions
└── public/               # Static assets
```

## Key Components

- **AnatomyExplorer**: Main interactive anatomy viewer
- **ExercisesBrowser**: Searchable exercise database
- **WorkoutPlan**: Workout planning and execution
- **WorkoutHistory**: Historical workout tracking

## Data Persistence

All user data is stored locally using:
- Zustand persist middleware
- localStorage for hotspot customizations
- No backend required

## Health Disclaimer

This application is for educational and informational purposes only. Always consult with qualified healthcare professionals before starting any exercise program. Use proper form and listen to your body to prevent injury.

## License

MIT License - feel free to customize for your needs.