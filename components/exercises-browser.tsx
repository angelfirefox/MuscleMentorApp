'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { muscles } from '@/data/muscles';
import { useWorkoutStore } from '@/store/workout-store';
import { EnhancedExerciseForm } from '@/components/smart-form-components';
import { Exercise, Muscle } from '@/types';
import { Zap, Search, Filter } from 'lucide-react';

interface ExerciseWithMuscle extends Exercise {
  muscleId: string;
  muscleLabel: string;
}

export function ExercisesBrowser() {
  const [searchTerm, setSearchTerm] = useState('');
  const [equipmentFilter, setEquipmentFilter] = useState<string>('all');
  const [muscleFilter, setMuscleFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const { addToPlan } = useWorkoutStore();
  const [showExerciseForm, setShowExerciseForm] = useState<ExerciseWithMuscle | null>(null);

  // Flatten all exercises with muscle info
  const allExercises: ExerciseWithMuscle[] = muscles.flatMap(muscle =>
    muscle.exercises.map(exercise => ({
      ...exercise,
      muscleId: muscle.id,
      muscleLabel: muscle.label,
    }))
  );

  // Get unique values for filters
  const equipmentTypes = Array.from(new Set(allExercises.map(ex => ex.equipment)));
  const muscleTypes = muscles.map(m => ({ id: m.id, label: m.label }));
  const difficultyTypes = Array.from(new Set(allExercises.map(ex => ex.difficulty).filter(Boolean))) as string[];

  // Filter exercises
  const filteredExercises = allExercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleLabel.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEquipment = equipmentFilter === 'all' || exercise.equipment === equipmentFilter;
    const matchesMuscle = muscleFilter === 'all' || exercise.muscleId === muscleFilter;
    const matchesDifficulty = difficultyFilter === 'all' || exercise.difficulty === difficultyFilter;

    return matchesSearch && matchesEquipment && matchesMuscle && matchesDifficulty;
  });

  const handleAddToPlan = (exercise: ExerciseWithMuscle) => {
    addToPlan({
      muscleId: exercise.muscleId,
      exerciseName: exercise.name,
      sets: exercise.defaultPrescription.sets,
      reps: exercise.defaultPrescription.reps,
    });
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-3xl font-bold mb-6">Exercise Browser</h1>
      
      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search exercises..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Equipment" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Equipment</SelectItem>
            {equipmentTypes.map(type => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select value={muscleFilter} onValueChange={setMuscleFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Muscle Group" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Muscles</SelectItem>
            {muscleTypes.map(muscle => (
              <SelectItem key={muscle.id} value={muscle.id}>{muscle.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            {difficultyTypes.map(difficulty => (
              <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-muted-foreground">
          {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
        </p>
        {(searchTerm || equipmentFilter !== 'all' || muscleFilter !== 'all' || difficultyFilter !== 'all') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchTerm('');
              setEquipmentFilter('all');
              setMuscleFilter('all');
              setDifficultyFilter('all');
            }}
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map((exercise, index) => (
          <Card key={`${exercise.muscleId}-${exercise.name}-${index}`} className="h-full">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{exercise.name}</CardTitle>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                <Badge variant="secondary">{exercise.equipment}</Badge>
                <Badge variant="outline">{exercise.muscleLabel}</Badge>
                {exercise.difficulty && (
                  <Badge variant="outline">{exercise.difficulty}</Badge>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col">
              <p className="text-sm text-muted-foreground mb-3">
                {exercise.defaultPrescription.sets} sets × {exercise.defaultPrescription.reps} reps
              </p>
              
              {exercise.cues && exercise.cues.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2">Form Cues:</h4>
                  <ul className="text-sm space-y-1">
                    {exercise.cues.slice(0, 3).map((cue, cueIndex) => (
                      <li key={cueIndex} className="flex items-center gap-2">
                        <Zap className="w-3 h-3 text-primary flex-shrink-0" />
                        {cue}
                      </li>
                    ))}
                    {exercise.cues.length > 3 && (
                      <li className="text-muted-foreground text-xs">
                        +{exercise.cues.length - 3} more cues
                      </li>
                    )}
                  </ul>
                </div>
              )}
              
              <Button
                className="w-full mt-auto"
                onClick={() => setShowExerciseForm(exercise)}
              >
                Customize & Add
              </Button>
              
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => handleAddToPlan(exercise)}
              >
                Quick Add
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="text-center py-12">
          <Filter className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}

      {/* Enhanced Exercise Form Modal */}
      {showExerciseForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <EnhancedExerciseForm
            exerciseName={showExerciseForm.name}
            equipment={showExerciseForm.equipment}
            onSave={(values) => {
              addToPlan({
                muscleId: showExerciseForm.muscleId,
                exerciseName: showExerciseForm.name,
                ...values
              });
              setShowExerciseForm(null);
            }}
            onCancel={() => setShowExerciseForm(null)}
          />
        </div>
      )}
    </div>
  );
}