'use client';
import { cn } from '@/lib/utils';
import React from 'react';

type Muscle =
  | 'chest'
  | 'shoulders'
  | 'biceps'
  | 'forearms'
  | 'abs'
  | 'quads'
  | 'calves'
  | 'traps'
  | 'triceps'
  | 'lats'
  | 'back'
  | 'glutes'
  | 'hamstrings';

interface MuscleGroupProps extends React.SVGProps<SVGPathElement> {
  name: Muscle;
  isSelected: boolean;
}

const MusclePath: React.FC<MuscleGroupProps> = ({ name, isSelected, ...props }) => (
  <path
    {...props}
    className={cn(
      'cursor-pointer transition-all duration-200 ease-in-out',
      isSelected ? 'fill-primary' : 'fill-muted-foreground/50 hover:fill-primary/70',
    )}
    onClick={() => (props.onClick as any)(name, !isSelected)}
  />
);

interface HumanBodyProps {
  selectedMuscles: Muscle[];
  onMuscleChange: (muscle: Muscle, isSelected: boolean) => void;
}

export function HumanBody({ selectedMuscles = [], onMuscleChange }: HumanBodyProps) {
  const handleClick = (muscle: Muscle, isSelected: boolean) => {
    onMuscleChange(muscle, isSelected);
  };
  
  return (
    <div className="flex justify-center items-start gap-8">
      {/* Front View */}
      <svg
        width="200"
        height="400"
        viewBox="0 0 200 400"
        xmlns="http://www.w3.org/2000/svg"
        onClick={(e:any) => e.stopPropagation()}
      >
        <title>Front View</title>
        {/* Head */}
        <circle cx="100" cy="40" r="25" fill="hsl(var(--muted))" />
        {/* Neck */}
        <rect x="90" y="65" width="20" height="15" fill="hsl(var(--muted))" />
        {/* Torso */}
        <path d="M 80 80 L 120 80 L 130 160 L 70 160 Z" fill="hsl(var(--muted))" />

        {/* Chest */}
        <MusclePath
          name="chest"
          isSelected={selectedMuscles.includes('chest')}
          onClick={handleClick as any}
          d="M 85 90 L 115 90 L 110 120 L 90 120 Z"
        />

        {/* Abs */}
        <MusclePath
          name="abs"
          isSelected={selectedMuscles.includes('abs')}
          onClick={handleClick as any}
          d="M 90 125 L 110 125 L 105 155 L 95 155 Z"
        />

        {/* Shoulders */}
        <MusclePath
          name="shoulders"
          isSelected={selectedMuscles.includes('shoulders')}
          onClick={handleClick as any}
          d="M 60 80 C 70 75, 80 75, 80 80 L 80 100 L 65 100 Z M 140 80 C 130 75, 120 75, 120 80 L 120 100 L 135 100 Z"
        />

        {/* Biceps */}
        <MusclePath
          name="biceps"
          isSelected={selectedMuscles.includes('biceps')}
          onClick={handleClick as any}
          d="M 65 105 L 80 105 L 80 140 L 70 140 Z M 120 105 L 135 105 L 130 140 L 120 140 Z"
        />

        {/* Forearms */}
        <MusclePath
          name="forearms"
          isSelected={selectedMuscles.includes('forearms')}
          onClick={handleClick as any}
          d="M 70 145 L 80 145 L 80 180 L 75 180 Z M 120 145 L 125 180 L 120 180 L 120 145 Z"
        />

        {/* Quads */}
        <MusclePath
          name="quads"
          isSelected={selectedMuscles.includes('quads')}
          onClick={handleClick as any}
          d="M 70 165 L 130 165 L 120 280 L 80 280 Z"
        />

        {/* Calves */}
        <MusclePath
          name="calves"
          isSelected={selectedMuscles.includes('calves')}
          onClick={handleClick as any}
          d="M 80 285 L 120 285 L 115 350 L 85 350 Z"
        />
      </svg>

      {/* Back View */}
      <svg
        width="200"
        height="400"
        viewBox="0 0 200 400"
        xmlns="http://www.w3.org/2000/svg"
        onClick={(e: any) => e.stopPropagation()}
      >
        <title>Back View</title>
        {/* Head */}
        <circle cx="100" cy="40" r="25" fill="hsl(var(--muted))" />
        {/* Neck */}
        <rect x="90" y="65" width="20" height="15" fill="hsl(var(--muted))" />
        {/* Torso */}
        <path d="M 80 80 L 120 80 L 130 160 L 70 160 Z" fill="hsl(var(--muted))" />

        {/* Traps */}
        <MusclePath
          name="traps"
          isSelected={selectedMuscles.includes('traps')}
          onClick={handleClick as any}
          d="M 90 80 L 110 80 L 115 100 L 85 100 Z"
        />

        {/* Back and Lats */}
        <MusclePath
          name="back"
          isSelected={selectedMuscles.includes('back')}
          onClick={handleClick as any}
          d="M 85 105 L 115 105 L 125 155 L 75 155 Z"
        />
         <MusclePath
          name="lats"
          isSelected={selectedMuscles.includes('lats')}
          onClick={handleClick as any}
          d="M 75 105 L 85 105 L 85 155 L 75 155 Z M 115 105 L 125 105 L 125 155 L 115 155 Z"
        />

        {/* Triceps */}
        <MusclePath
          name="triceps"
          isSelected={selectedMuscles.includes('triceps')}
          onClick={handleClick as any}
          d="M 65 105 L 80 105 L 80 140 L 70 140 Z M 120 105 L 135 105 L 130 140 L 120 140 Z"
        />
        
        {/* Glutes */}
        <MusclePath
          name="glutes"
          isSelected={selectedMuscles.includes('glutes')}
          onClick={handleClick as any}
          d="M 75 160 L 125 160 L 120 190 L 80 190 Z"
        />

        {/* Hamstrings */}
        <MusclePath
          name="hamstrings"
          isSelected={selectedMuscles.includes('hamstrings')}
          onClick={handleClick as any}
          d="M 80 195 L 120 195 L 115 280 L 85 280 Z"
        />

        {/* Calves */}
        <MusclePath
          name="calves"
          isSelected={selectedMuscles.includes('calves')}
          onClick={handleClick as any}
          d="M 85 285 L 115 285 L 110 350 L 90 350 Z"
        />
      </svg>
    </div>
  );
}
