'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useWorkoutStore } from '@/store/workout-store';
import { muscles } from '@/data/muscles';
import { Trash2, Calendar, Clock, TrendingUp, BarChart3 } from 'lucide-react';
import { format } from 'date-fns';

export function WorkoutHistory() {
  const { history, removeFromHistory } = useWorkoutStore();

  const formatDuration = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const getMuscleLabel = (muscleId: string) => {
    return muscles.find(m => m.id === muscleId)?.label || muscleId;
  };

  const groupedHistory = history.reduce((groups, workout) => {
    const date = format(new Date(workout.date), 'yyyy-MM-dd');
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(workout);
    return groups;
  }, {} as Record<string, typeof history>);

  const totalWorkouts = history.length;
  const totalVolume = history.reduce((sum, w) => sum + w.totalVolume, 0);
  const averageVolume = totalWorkouts > 0 ? totalVolume / totalWorkouts : 0;

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Workout History</h1>

      {history.length === 0 ? (
        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No workout history</h3>
          <p className="text-muted-foreground mb-4">
            Complete your first workout to see your progress here
          </p>
          <Button asChild>
            <a href="/plan">Start Planning</a>
          </Button>
        </div>
      ) : (
        <>
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalWorkouts}</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{Math.round(totalVolume)}kg</div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg. Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{Math.round(averageVolume)}kg</div>
              </CardContent>
            </Card>
          </div>

          {/* History by Date */}
          <div className="space-y-6">
            {Object.entries(groupedHistory)
              .sort(([a], [b]) => new Date(b).getTime() - new Date(a).getTime())
              .map(([date, workouts]) => (
                <div key={date}>
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-5 h-5 text-muted-foreground" />
                    <h2 className="text-xl font-semibold">
                      {format(new Date(date), 'EEEE, MMMM d, yyyy')}
                    </h2>
                    <Badge variant="secondary">{workouts.length} workout{workouts.length !== 1 ? 's' : ''}</Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {workouts.map((workout) => (
                      <Card key={workout.id}>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm text-muted-foreground">
                                  {format(new Date(workout.date), 'h:mm a')}
                                </span>
                              </div>
                              {workout.duration && (
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">
                                    {formatDuration(workout.duration)}
                                  </span>
                                </div>
                              )}
                              <Badge variant="outline">
                                {Math.round(workout.totalVolume)}kg total volume
                              </Badge>
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromHistory(workout.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="space-y-3">
                            {workout.exercises.map((exercise, index) => (
                              <div key={index}>
                                <div className="flex items-center justify-between mb-2">
                                  <div>
                                    <h4 className="font-medium">{exercise.exerciseName}</h4>
                                    <Badge variant="outline" className="text-xs">
                                      {getMuscleLabel(exercise.muscleId)}
                                    </Badge>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {exercise.sets.length} sets
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
                                  {exercise.sets.map((set, setIndex) => (
                                    <div key={setIndex} className="text-xs bg-muted p-2 rounded">
                                      <span className="font-medium">{set.reps} reps</span>
                                      {set.weight && (
                                        <span className="text-muted-foreground ml-1">
                                          @ {set.weight}kg
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                                
                                {exercise.notes && (
                                  <p className="text-sm text-muted-foreground italic">
                                    "{exercise.notes}"
                                  </p>
                                )}
                                
                                {index < workout.exercises.length - 1 && (
                                  <Separator className="mt-3" />
                                )}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}