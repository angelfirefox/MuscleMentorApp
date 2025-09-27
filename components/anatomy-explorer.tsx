'use client';

import React from 'react';
import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EnhancedExerciseForm, BulkAddForm } from '@/components/smart-form-components';
import { Bug, Eye, EyeOff, Zap } from 'lucide-react';
import { muscles } from '@/data/muscles';
import { useWorkoutStore } from '@/store/workout-store';
import { useHotspotStore } from '@/store/hotspot-store';
import { Muscle } from '@/types';
import { cn } from '@/lib/utils';

type AnatomyView = 'front' | 'back';

interface HotspotProps {
  muscle: Muscle;
  view: AnatomyView;
  onMuscleClick: (muscle: Muscle) => void;
  isDebugMode: boolean;
  onHotspotUpdate?: (muscleId: string, hotspot: any) => void;
  containerRef: React.RefObject<HTMLDivElement>;
}

function Hotspot({ muscle, view, onMuscleClick, isDebugMode, onHotspotUpdate, containerRef }: HotspotProps) {
  const { hotspotEdits } = useHotspotStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [containerDimensions, setContainerDimensions] = useState({ width: 0, height: 0 });
  const dragRef = useRef<{ startX: number; startY: number; startPos: { x: number; y: number } }>({ 
    startX: 0, 
    startY: 0, 
    startPos: { x: 0, y: 0 } 
  });

  // Update container dimensions on resize
  React.useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [containerRef]);
  const shouldShow = muscle.side === view || muscle.side === 'both';
  if (!shouldShow) return null;

  const currentHotspot = hotspotEdits[muscle.id] || muscle.hotspot;
  
  // Calculate responsive hotspot dimensions
  const getResponsiveHotspot = () => {
    const baseWidth = containerDimensions.width || 800;
    const baseHeight = containerDimensions.height || 1200;
    
    // Scale hotspots based on container size
    const scaleX = baseWidth / 800; // Match your actual image dimensions
    const scaleY = baseHeight / 1200; // Match your actual image dimensions
    
    return {
      x: currentHotspot.x,
      y: currentHotspot.y,
      w: Math.max(3, currentHotspot.w), // Keep original size, minimum 3%
      h: Math.max(3, currentHotspot.h), // Keep original size, minimum 3%
      shape: currentHotspot.shape || 'circle', // Default to circle
    };
  };

  const responsiveHotspot = getResponsiveHotspot();

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!isDebugMode) {
      onMuscleClick(muscle);
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.parentElement!.getBoundingClientRect();
    
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPos: {
        x: (rect.left - parentRect.left) / parentRect.width * 100,
        y: (rect.top - parentRect.top) / parentRect.height * 100,
      }
    };
    
    setIsDragging(true);
  }, [muscle, onMuscleClick, isDebugMode]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !isDebugMode || !onHotspotUpdate) return;

    e.preventDefault();
    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;
    
    const parentRect = containerRef.current?.getBoundingClientRect();
    if (!parentRect) return;
    
    const deltaXPercent = (deltaX / parentRect.width) * 100;
    const deltaYPercent = (deltaY / parentRect.height) * 100;
    
    const newHotspot = {
      ...currentHotspot,
      x: Math.max(0, Math.min(100 - responsiveHotspot.w, dragRef.current.startPos.x + deltaXPercent)),
      y: Math.max(0, Math.min(100 - responsiveHotspot.h, dragRef.current.startPos.y + deltaYPercent)),
    };
    
    onHotspotUpdate(muscle.id, newHotspot);
  }, [isDragging, isDebugMode, onHotspotUpdate, muscle.id, currentHotspot, responsiveHotspot, containerRef]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
  }, []);

  // Add global mouse event listeners when dragging
  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Get shape-specific styles
  const getShapeStyles = () => {
    const baseStyles = {
      left: `${responsiveHotspot.x}%`,
      top: `${responsiveHotspot.y}%`,
      width: `${responsiveHotspot.w}%`,
      height: `${responsiveHotspot.h}%`,
    };

    switch (responsiveHotspot.shape) {
      case 'ellipse':
        return {
          ...baseStyles,
          borderRadius: '50%',
        };
      case 'circle':
      default:
        const size = Math.min(responsiveHotspot.w, responsiveHotspot.h);
        return {
          ...baseStyles,
          width: `${size}%`,
          height: `${size}%`,
          borderRadius: '50%',
        };
    }
  };
  return (
    <div
      className={cn(
        "absolute cursor-pointer transition-colors",
        isDebugMode
          ? "border-2 border-red-500 bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center"
          : "hover:bg-primary/25 focus:bg-primary/35 focus:outline-none focus:ring-2 focus:ring-primary hover:scale-110 shadow-lg hover:shadow-xl"
      )}
      style={getShapeStyles()}
      onMouseDown={handleMouseDown}
      role="button"
      tabIndex={0}
      aria-label={`Select ${muscle.label}`}
      title={muscle.label}
    >
      {isDebugMode && (
        <div className="text-xs font-bold text-red-700 bg-red-100/90 px-1 py-0.5 rounded text-center leading-tight">
          {muscle.id}
        </div>
      )}
      {!isDebugMode && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-primary/25 opacity-0 hover:opacity-100 transition-opacity duration-200" 
               style={{ borderRadius: 'inherit' }} />
          <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300 animate-pulse" 
               style={{ borderRadius: 'inherit' }} />
        </>
      )}
    </div>
  );
}

export function AnatomyExplorer() {
  const [view, setView] = useState<AnatomyView>('front');
  const [selectedMuscle, setSelectedMuscle] = useState<Muscle | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [showExerciseForm, setShowExerciseForm] = useState<string | null>(null);
  const [showBulkAdd, setShowBulkAdd] = useState(false);
  const { debugMode, toggleDebugMode, updateHotspot, resetHotspots } = useHotspotStore();
  const { addToPlan } = useWorkoutStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMuscleClick = (muscle: Muscle) => {
    if (debugMode) return;
    setSelectedMuscle(muscle);
    setIsSheetOpen(true);
  };

  const handleAddToPlan = (muscle: Muscle, exerciseName: string) => {
    const exercise = muscle.exercises.find(ex => ex.name === exerciseName);
    if (exercise) {
      addToPlan({
        muscleId: muscle.id,
        exerciseName: exercise.name,
        sets: exercise.defaultPrescription.sets,
        reps: exercise.defaultPrescription.reps,
      });
    }
  };

  const handleBulkAdd = (exercises: any[]) => {
    exercises.forEach(exercise => addToPlan(exercise));
    setShowBulkAdd(false);
    setIsSheetOpen(false);
  };
  return (
    <div className="container mx-auto p-4 max-w-4xl">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant={view === 'front' ? 'default' : 'outline'}
            onClick={() => setView('front')}
          >
            Front
          </Button>
          <Button
            variant={view === 'back' ? 'default' : 'outline'}
            onClick={() => setView('back')}
          >
            Back
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={debugMode ? 'destructive' : 'outline'}
            size="sm"
            onClick={toggleDebugMode}
          >
            <Bug className="w-4 h-4 mr-2" />
            Debug {debugMode ? 'ON' : 'OFF'}
          </Button>
          {debugMode && (
            <Button variant="outline" size="sm" onClick={resetHotspots}>
              Reset Hotspots
            </Button>
          )}
        </div>
      </div>

      {/* Anatomy Image with Hotspots */}
      <div 
        ref={containerRef}
        className="relative anatomy-container mx-auto max-w-lg bg-gradient-to-br from-muted to-muted/80 rounded-xl overflow-hidden shadow-lg"
      >
        <Image
          src={view === 'front' ? "/1000032835.jpg" : "/1000032837.jpg"}
          alt={`${view === 'front' ? 'Front' : 'Back'} view muscle anatomy diagram`}
          width={800}
          height={1200}
          className="w-full h-auto select-none"
          draggable={false}
          priority
        />
        
        {/* Hotspot overlay */}
        <div className="absolute inset-0">
          {muscles
            .filter(muscle => muscle.side === view || muscle.side === 'both')
            .map((muscle) => (
              <Hotspot
                key={muscle.id}
                muscle={muscle}
                view={view}
                onMuscleClick={handleMuscleClick}
                isDebugMode={debugMode}
                onHotspotUpdate={updateHotspot}
                containerRef={containerRef}
              />
            ))}
        </div>
        
        {/* Visual feedback overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-2 left-2 bg-black/20 text-white text-xs px-2 py-1 rounded">
            {view.toUpperCase()} VIEW
          </div>
        </div>
      </div>

      {debugMode && (
        <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
          <h3 className="font-semibold mb-2">Debug Mode Active</h3>
          <p className="text-sm text-muted-foreground">
            Click and drag hotspots to reposition them. Changes are automatically saved to localStorage.
            Switch to normal mode to test muscle selection. Hotspots automatically scale with container size.
          </p>
        </div>
      )}

      {/* Muscle Detail Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto">
          {selectedMuscle && (
            <>
              <SheetHeader>
                <SheetTitle>{selectedMuscle.label}</SheetTitle>
              </SheetHeader>
              
              <div className="mt-6">
                <p className="text-muted-foreground mb-6">{selectedMuscle.notes}</p>
                
                <Tabs defaultValue="exercises" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="exercises">Exercises</TabsTrigger>
                    <TabsTrigger value="quick-add">Quick Add</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="exercises" className="mt-4 space-y-4">
                    {/* Bulk add option */}
                    <div className="flex gap-2 mb-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowBulkAdd(true)}
                        className="flex-1"
                      >
                        Add All ({selectedMuscle.exercises.length})
                      </Button>
                    </div>

                    {selectedMuscle.exercises.map((exercise, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold">{exercise.name}</h4>
                          <div className="flex gap-1">
                            <Badge variant="secondary" className="text-xs">
                              {exercise.equipment}
                            </Badge>
                            {exercise.difficulty && (
                              <Badge variant="outline" className="text-xs">
                                {exercise.difficulty}
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">
                          {exercise.defaultPrescription.sets} sets × {exercise.defaultPrescription.reps} reps
                        </p>
                        
                        {exercise.cues && (
                          <ul className="text-sm space-y-1 mb-3">
                            {exercise.cues.map((cue, cueIndex) => (
                              <li key={cueIndex} className="flex items-center gap-2">
                                <Zap className="w-3 h-3 text-primary flex-shrink-0" />
                                {cue}
                              </li>
                            ))}
                          </ul>
                        )}
                        
                        <Button
                          size="sm" 
                          variant="outline"
                          className="w-full mb-2"
                          onClick={() => setShowExerciseForm(exercise.name)}
                        >
                          Customize & Add
                        </Button>
                        
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleAddToPlan(selectedMuscle, exercise.name)}
                        >
                          Quick Add
                        </Button>
                      </Card>
                    ))}
                  </TabsContent>
                  
                  <TabsContent value="quick-add" className="mt-4">
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">
                        One-click add exercises with smart defaults:
                      </p>
                      {selectedMuscle.exercises.map((exercise, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="w-full justify-start"
                          onClick={() => {
                            handleAddToPlan(selectedMuscle, exercise.name);
                          }}
                        >
                          <span className="flex-1 text-left">{exercise.name}</span>
                          <Badge variant="secondary" className="ml-2">
                            {exercise.equipment}
                          </Badge>
                        </Button>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Enhanced Exercise Form Modal */}
      {showExerciseForm && selectedMuscle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <EnhancedExerciseForm
            exerciseName={showExerciseForm}
            equipment={selectedMuscle.exercises.find(ex => ex.name === showExerciseForm)?.equipment || 'Bodyweight'}
            onSave={(values) => {
              addToPlan({
                muscleId: selectedMuscle.id,
                exerciseName: showExerciseForm,
                ...values
              });
              setShowExerciseForm(null);
              setIsSheetOpen(false);
            }}
            onCancel={() => setShowExerciseForm(null)}
          />
        </div>
      )}
      {/* Bulk Add Form Modal */}
      {showBulkAdd && selectedMuscle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <BulkAddForm
            exercises={selectedMuscle.exercises.map(ex => ({
              name: ex.name,
              equipment: ex.equipment,
              muscleId: selectedMuscle.id
            }))}
            onSave={handleBulkAdd}
            onCancel={() => setShowBulkAdd(false)}
          />
        </div>
      )}
    </div>
  );
}