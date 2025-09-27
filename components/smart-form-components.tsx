'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, ChevronRight, Plus, Minus, Clock, Weight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

// Type definitions for form values
interface ExerciseFormValues {
  sets: number;
  reps: string;
  weight: string | number;
  rest: number;
  notes: string;
  tempo: string;
  rpe: string;
}

// Smart defaults based on exercise type and user history
const getSmartDefaults = (exerciseName: string, equipment: string, userHistory?: any[]) => {
  const baseDefaults = {
    bodyweight: { sets: 3, reps: '10-15', rest: 60 },
    dumbbell: { sets: 3, reps: '8-12', rest: 90 },
    barbell: { sets: 3, reps: '5-8', rest: 120 },
    cable: { sets: 3, reps: '10-15', rest: 75 },
    machine: { sets: 3, reps: '8-12', rest: 75 }
  };

  const equipmentKey = equipment.toLowerCase() as keyof typeof baseDefaults;
  const defaults = baseDefaults[equipmentKey] || baseDefaults.bodyweight;

  // Adjust based on exercise type
  if (exerciseName.toLowerCase().includes('plank')) {
    return { ...defaults, reps: '30-60s', rest: 45 };
  }
  if (exerciseName.toLowerCase().includes('deadlift')) {
    return { ...defaults, sets: 3, reps: '3-5', rest: 180 };
  }
  if (exerciseName.toLowerCase().includes('curl')) {
    return { ...defaults, reps: '12-15', rest: 60 };
  }

  return defaults;
};

// Progressive disclosure for advanced options
interface AdvancedOptionsProps {
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function AdvancedOptions({ isOpen, onToggle, children }: AdvancedOptionsProps) {
  return (
    <Collapsible open={isOpen} onOpenChange={onToggle}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-between p-2 h-auto">
          <span className="text-sm text-muted-foreground">Advanced Options</span>
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-3 pt-2">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

// Smart input with validation and suggestions
interface SmartInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'number';
  placeholder?: string;
  suggestions?: string[];
  error?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
}

function SmartInput({ 
  label, 
  value, 
  onChange, 
  type = 'text', 
  placeholder, 
  suggestions = [], 
  error, 
  required = false,
  min,
  max,
  step
}: SmartInputProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [touched, setTouched] = useState(false);

  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(value.toLowerCase()) && s !== value
  );

  return (
    <div className="space-y-1">
      <Label className={cn("text-sm font-medium", required && "after:content-['*'] after:text-red-500 after:ml-1")}>
        {label}
      </Label>
      <div className="relative">
        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => {
            setTouched(true);
            setTimeout(() => setShowSuggestions(false), 200);
          }}
          placeholder={placeholder}
          className={cn(error && touched && "border-red-500")}
          min={min}
          max={max}
          step={step}
        />
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-32 overflow-y-auto">
            {filteredSuggestions.slice(0, 5).map((suggestion, index) => (
              <button
                key={index}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 text-sm"
                onClick={() => {
                  onChange(suggestion);
                  setShowSuggestions(false);
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && touched && (
        <p className="text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}

// Quick preset buttons for common values
interface QuickPresetsProps {
  label: string;
  presets: Array<{ label: string; value: string }>;
  onSelect: (value: string) => void;
  currentValue: string;
}

function QuickPresets({ label, presets, onSelect, currentValue }: QuickPresetsProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex flex-wrap gap-1">
        {presets.map((preset) => (
          <Button
            key={preset.value}
            variant={currentValue === preset.value ? "default" : "outline"}
            size="sm"
            onClick={() => onSelect(preset.value)}
            className="h-7 px-2 text-xs"
          >
            {preset.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

// Enhanced exercise form with smart defaults and progressive disclosure
interface EnhancedExerciseFormProps {
  exerciseName: string;
  equipment: string;
  initialValues?: any;
  onSave: (values: any) => void;
  onCancel: () => void;
}

export function EnhancedExerciseForm({ 
  exerciseName, 
  equipment, 
  initialValues, 
  onSave, 
  onCancel 
}: EnhancedExerciseFormProps) {
  const smartDefaults = getSmartDefaults(exerciseName, equipment);
  
  const [values, setValues] = useState<ExerciseFormValues>({
    sets: initialValues?.sets || smartDefaults.sets,
    reps: initialValues?.reps || smartDefaults.reps,
    weight: initialValues?.weight || '',
    rest: initialValues?.rest || smartDefaults.rest,
    notes: initialValues?.notes || '',
    tempo: initialValues?.tempo || '',
    rpe: initialValues?.rpe || '',
    ...initialValues
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Real-time validation
  useEffect(() => {
    const newErrors: Record<string, string> = {};
    
    if (values.sets < 1) newErrors.sets = 'Sets must be at least 1';
    if (values.sets > 10) newErrors.sets = 'Sets should typically be 10 or fewer';
    if (values.weight && typeof values.weight === 'number' && values.weight < 0) newErrors.weight = 'Weight cannot be negative';
    if (values.rest && (values.rest < 0 || values.rest > 600)) {
      newErrors.rest = 'Rest should be between 0-600 seconds';
    }

    setErrors(newErrors);
  }, [values]);

  const handleSave = () => {
    if (Object.keys(errors).length === 0) {
      onSave(values);
    }
  };

  const resetToDefaults = () => {
    setValues((prev: ExerciseFormValues) => ({
      ...prev,
      sets: smartDefaults.sets,
      reps: smartDefaults.reps,
      rest: smartDefaults.rest,
      weight: '',
      tempo: '',
      rpe: ''
    }));
  };

  const repPresets = [
    { label: '1-3', value: '1-3' },
    { label: '4-6', value: '4-6' },
    { label: '8-12', value: '8-12' },
    { label: '12-15', value: '12-15' },
    { label: '15+', value: '15+' }
  ];

  const restPresets = [
    { label: '30s', value: '30' },
    { label: '60s', value: '60' },
    { label: '90s', value: '90' },
    { label: '2min', value: '120' },
    { label: '3min', value: '180' }
  ];

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{exerciseName}</CardTitle>
          <Badge variant="outline">{equipment}</Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Essential fields - always visible */}
        <div className="grid grid-cols-2 gap-3">
          <SmartInput
            label="Sets"
            value={values.sets.toString()}
            onChange={(v) => setValues(prev => ({ ...prev, sets: parseInt(v) || 1 }))}
            type="number"
            min={1}
            max={10}
            error={errors.sets}
            required
          />
          
          <div className="space-y-1">
            <QuickPresets
              label="Reps"
              presets={repPresets}
              onSelect={(v) => setValues(prev => ({ ...prev, reps: v }))}
              currentValue={values.reps}
            />
            <Input
              value={values.reps}
              onChange={(e) => setValues(prev => ({ ...prev, reps: e.target.value }))}
              placeholder="e.g., 8-12"
              className="h-8"
            />
          </div>
        </div>

        {/* Weight - only show for weighted exercises */}
        {equipment !== 'Bodyweight' && (
          <SmartInput
            label="Weight (kg)"
            value={values.weight.toString()}
            onChange={(v) => setValues(prev => ({ ...prev, weight: parseFloat(v) || '' }))}
            type="number"
            step={0.5}
            min={0}
            placeholder="Optional"
            error={errors.weight}
          />
        )}

        {/* Progressive disclosure for advanced options */}
        <AdvancedOptions isOpen={showAdvanced} onToggle={() => setShowAdvanced(!showAdvanced)}>
          <QuickPresets
            label="Rest Time"
            presets={restPresets}
            onSelect={(v) => setValues(prev => ({ ...prev, rest: parseInt(v) }))}
            currentValue={values.rest.toString()}
          />
          
          <SmartInput
            label="Tempo"
            value={values.tempo}
            onChange={(v) => setValues(prev => ({ ...prev, tempo: v }))}
            placeholder="e.g., 3-1-2-0"
            suggestions={['3-1-2-0', '2-0-2-0', '4-2-1-0']}
          />
          
          <SmartInput
            label="RPE (1-10)"
            value={values.rpe}
            onChange={(v) => setValues(prev => ({ ...prev, rpe: v }))}
            type="number"
            min={1}
            max={10}
            placeholder="Rate of Perceived Exertion"
          />
          
          <div className="space-y-1">
            <Label className="text-sm font-medium">Notes</Label>
            <Textarea
              value={values.notes}
              onChange={(e) => setValues(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Form cues, modifications, etc."
              rows={2}
              className="resize-none"
            />
          </div>
        </AdvancedOptions>

        {/* Action buttons */}
        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} className="flex-1" disabled={Object.keys(errors).length > 0}>
            Add to Plan
          </Button>
          <Button variant="outline" size="icon" onClick={resetToDefaults} title="Reset to defaults">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>

        {/* Smart suggestions */}
        <div className="text-xs text-muted-foreground bg-muted p-2 rounded">
          💡 Suggested: {smartDefaults.sets} sets × {smartDefaults.reps} reps, {smartDefaults.rest}s rest
        </div>
      </CardContent>
    </Card>
  );
}

// Bulk add form for multiple exercises
interface BulkAddFormProps {
  exercises: Array<{ name: string; equipment: string; muscleId: string }>;
  onSave: (exercises: any[]) => void;
  onCancel: () => void;
}

export function BulkAddForm({ exercises, onSave, onCancel }: BulkAddFormProps) {
  const [globalSettings, setGlobalSettings] = useState({
    sets: 3,
    reps: '8-12',
    rest: 90
  });

  const [individualSettings, setIndividualSettings] = useState<Record<string, any>>({});

  const handleGlobalChange = (field: string, value: any) => {
    setGlobalSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleIndividualChange = (exerciseKey: string, field: string, value: any) => {
    setIndividualSettings(prev => ({
      ...prev,
      [exerciseKey]: {
        ...prev[exerciseKey],
        [field]: value
      }
    }));
  };

  const handleSave = () => {
    const result = exercises.map((exercise, index) => {
      const key = `${exercise.muscleId}-${exercise.name}`;
      const individual = individualSettings[key] || {};
      const smartDefaults = getSmartDefaults(exercise.name, exercise.equipment);
      
      return {
        muscleId: exercise.muscleId,
        exerciseName: exercise.name,
        sets: individual.sets ?? globalSettings.sets,
        reps: individual.reps ?? globalSettings.reps,
        rest: individual.rest ?? globalSettings.rest,
        weight: individual.weight,
        notes: individual.notes
      };
    });
    
    onSave(result);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Add Multiple Exercises</CardTitle>
        <p className="text-sm text-muted-foreground">
          Set global defaults or customize individual exercises
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Global settings */}
        <div className="p-4 bg-muted rounded-lg">
          <h3 className="font-medium mb-3">Global Settings</h3>
          <div className="grid grid-cols-3 gap-3">
            <SmartInput
              label="Default Sets"
              value={globalSettings.sets.toString()}
              onChange={(v) => handleGlobalChange('sets', parseInt(v) || 3)}
              type="number"
              min={1}
              max={10}
            />
            <SmartInput
              label="Default Reps"
              value={globalSettings.reps}
              onChange={(v) => handleGlobalChange('reps', v)}
              placeholder="e.g., 8-12"
            />
            <SmartInput
              label="Default Rest (s)"
              value={globalSettings.rest.toString()}
              onChange={(v) => handleGlobalChange('rest', parseInt(v) || 90)}
              type="number"
              min={0}
              max={600}
            />
          </div>
        </div>

        {/* Individual exercises */}
        <div className="space-y-3">
          <h3 className="font-medium">Exercises ({exercises.length})</h3>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {exercises.map((exercise, index) => {
              const key = `${exercise.muscleId}-${exercise.name}`;
              const settings = individualSettings[key] || {};
              
              return (
                <div key={key} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{exercise.name}</span>
                    <Badge variant="outline">{exercise.equipment}</Badge>
                  </div>
                  
                  <Collapsible>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-6 p-0 text-xs">
                        Customize
                      </Button>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pt-2">
                      <div className="grid grid-cols-2 gap-2">
                        <Input
                          placeholder={`Sets (${globalSettings.sets})`}
                          value={settings.sets || ''}
                          onChange={(e) => handleIndividualChange(key, 'sets', parseInt(e.target.value) || undefined)}
                          type="number"
                          className="h-8"
                        />
                        <Input
                          placeholder={`Reps (${globalSettings.reps})`}
                          value={settings.reps || ''}
                          onChange={(e) => handleIndividualChange(key, 'reps', e.target.value)}
                          className="h-8"
                        />
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSave} className="flex-1">
            Add All Exercises
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}