'use client';

import React from 'react';
import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { EnhancedExerciseForm } from '@/components/smart-form-components';
import { useWorkoutStore } from '@/store/workout-store';
import { muscles } from '@/data/muscles';
import { Trash2, Play, Clock, Weight, RotateCcw, CheckCircle } from 'lucide-react';

export function WorkoutPlan() {
  const {
    currentPlan,
    removeFromPlan,
    updatePlanExercise,
    clearPlan,
    startWorkout,
    finishWorkout,
    isWorkoutActive,
    toggleExerciseComplete,
  } = useWorkoutStore();

  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [editingExercise, setEditingExercise] = useState<string | null>(null);

  // Start timer when workout becomes active
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isWorkoutActive) {
      interval = setInterval(() => {
        setWorkoutTimer(prev => prev + 1);
      }, 1000);
    } else {
      setWorkoutTimer(0);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getMuscleLabel = (muscleId: string) => {
    return muscles.find(m => m.id === muscleId)?.label || muscleId;
  };

  const completedCount = currentPlan.filter(ex => ex.completed).length;
  const totalCount = currentPlan.length;

  const handleQuickEdit = useCallback((exerciseId: string) => {
    setEditingExercise(exerciseId);
  }, []);

  const handleSaveEdit = useCallback((exerciseId: string, values: any) => {
    updatePlanExercise(exerciseId, values);
    setEditingExercise(null);
  }, [updatePlanExercise]);
  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Workout Plan</h1>
        {isWorkoutActive && (
          <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg">
            <Clock className="w-5 h-5" />
            <span className="font-mono text-lg">{formatTime(workoutTimer)}</span>
          </div>
        )}
      </div>

      {currentPlan.length === 0 ? (
        <div className="text-center py-12">
          <Weight className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No exercises in your plan</h3>
          <p className="text-muted-foreground mb-4">
            Add exercises from the anatomy explorer or exercise browser
          </p>
          <Button asChild>
            <a href="/">Explore Anatomy</a>
          </Button>
        </div>
      ) : (
        <>
          {/* Workout Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              {!isWorkoutActive ? (
                <Button onClick={startWorkout} className="gap-2">
                  <Play className="w-4 h-4" />
                  Start Workout
                </Button>
              ) : (
                <Button onClick={finishWorkout} variant="destructive" className="gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Finish Workout ({completedCount}/{totalCount})
                </Button>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={clearPlan} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Clear Plan
              </Button>
            </div>
          </div>

          {/* Exercise List */}
          <div className="space-y-4">
            {currentPlan.map((exercise) => (
              <div key={exercise.id}>
                {editingExercise === exercise.id ? (
                  <div className="flex justify-center">
                    <EnhancedExerciseForm
                      exerciseName={exercise.exerciseName}
                      equipment={muscles.find(m => m.id === exercise.muscleId)?.exercises.find(ex => ex.name === exercise.exerciseName)?.equipment || 'Bodyweight'}
                      initialValues={exercise}
                      onSave={(values) => handleSaveEdit(exercise.id, values)}
                      onCancel={() => setEditingExercise(null)}
                    />
                  </div>
                ) : (
                  <Card className={`transition-all ${exercise.completed ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : ''}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <CardTitle className="text-lg">{exercise.exerciseName}</CardTitle>
                            {isWorkoutActive && (
                              <Button
                                size="sm"
                                variant={exercise.completed ? "default" : "outline"}
                                onClick={() => toggleExerciseComplete(exercise.id)}
                                className="gap-1"
                              >
                                <CheckCircle className="w-3 h-3" />
                                {exercise.completed ? "Done" : "Mark Done"}
                              </Button>
                            )}
                          </div>
                          <Badge variant="outline">{getMuscleLabel(exercise.muscleId)}</Badge>
                        </div>
                        
                        {!isWorkoutActive && (
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuickEdit(exercise.id)}
                              className="text-muted-foreground hover:text-foreground"
                            >
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromPlan(exercise.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      {/* Simplified display - key info only */}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{exercise.sets}</span>
                          <span className="text-muted-foreground">sets</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-medium">{exercise.reps}</span>
                          <span className="text-muted-foreground">reps</span>
                        </div>
                        {exercise.weight && (
                          <div className="flex items-center gap-1">
                            <Weight className="w-3 h-3" />
                            <span className="font-medium">{exercise.weight}kg</span>
                          </div>
                        )}
                        {exercise.rest && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span className="font-medium">{exercise.rest}s</span>
                          </div>
                        )}
                      </div>
                      
                      {exercise.notes && (
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          "{exercise.notes}"
                        </p>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            ))}
          </div>

          {/* Summary */}
          {currentPlan.length > 0 && (
            <div className="mt-6 p-4 bg-muted rounded-lg">
              <h3 className="font-semibold mb-2">Workout Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Total Exercises:</span>
                  <span className="ml-2 font-medium">{currentPlan.length}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Total Sets:</span>
                  <span className="ml-2 font-medium">
                    {currentPlan.reduce((sum, ex) => sum + ex.sets, 0)}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Muscle Groups:</span>
                  <span className="ml-2 font-medium">
                    {new Set(currentPlan.map(ex => ex.muscleId)).size}
                  </span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}