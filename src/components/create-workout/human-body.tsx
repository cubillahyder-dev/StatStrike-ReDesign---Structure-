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
  | 'lower_back'
  | 'glutes'
  | 'hamstrings';

interface MuscleGroupProps extends React.SVGProps<SVGPathElement> {
  name: Muscle;
  isSelected: boolean;
  onMuscleClick: (muscle: Muscle, isSelected: boolean) => void;
}

const MusclePath: React.FC<MuscleGroupProps> = ({ name, isSelected, onMuscleClick, ...props }) => (
  <path
    {...props}
    className={cn(
      'cursor-pointer transition-all duration-200 ease-in-out',
      isSelected ? 'fill-primary/80 stroke-primary stroke-2' : 'fill-muted-foreground/30 hover:fill-primary/50',
    )}
    onClick={() => onMuscleClick(name, !isSelected)}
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
        width="150"
        height="300"
        viewBox="0 0 200 400"
        xmlns="http://www.w3.org/2000/svg"
        onClick={(e:any) => e.stopPropagation()}
      >
        <title>Front View</title>
        {/* Base Body */}
        <path d="M100,20 A20,20 0 1,1 100,60 A20,20 0 1,1 100,20 M95,60 V75 H105 V60 M80,75 H120 L130,170 H70 Z M70,170 L80,380 H60 Z M130,170 L120,380 H140 Z M60,80 L50,180 H65 Z M140,80 L150,180 H135 Z" fill="hsl(var(--muted))" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5"/>

        {/* Chest */}
        <MusclePath
          name="chest"
          isSelected={selectedMuscles.includes('chest')}
          onMuscleClick={handleClick}
          d="M85,85 C100,80 100,80 115,85 L118,125 H82 Z"
        />

        {/* Abs */}
        <MusclePath
          name="abs"
          isSelected={selectedMuscles.includes('abs')}
          onMuscleClick={handleClick}
          d="M88,128 H112 V165 H88 Z"
        />

        {/* Shoulders */}
        <MusclePath
          name="shoulders"
          isSelected={selectedMuscles.includes('shoulders')}
          onMuscleClick={handleClick}
          d="M80,78 C65,85 60,100 65,110 L80,105 Z M120,78 C135,85 140,100 135,110 L120,105 Z"
        />

        {/* Biceps */}
        <MusclePath
          name="biceps"
          isSelected={selectedMuscles.includes('biceps')}
          onMuscleClick={handleClick}
          d="M68,112 L80,108 V145 L68,150 Z M132,112 L120,108 V145 L132,150 Z"
        />

        {/* Forearms */}
        <MusclePath
          name="forearms"
          isSelected={selectedMuscles.includes('forearms')}
          onMuscleClick={handleClick}
          d="M70,152 L80,148 V180 L70,180 Z M130,152 L120,148 V180 L130,180 Z"
        />

        {/* Quads */}
        <MusclePath
          name="quads"
          isSelected={selectedMuscles.includes('quads')}
          onMuscleClick={handleClick}
          d="M75,170 H125 L120,300 H80 Z"
        />

        {/* Calves */}
        <MusclePath
          name="calves"
          isSelected={selectedMuscles.includes('calves')}
          onMuscleClick={handleClick}
          d="M82,305 H118 L115,360 H85 Z"
        />
      </svg>

      {/* Back View */}
      <svg
        width="150"
        height="300"
        viewBox="0 0 200 400"
        xmlns="http://www.w3.org/2000/svg"
        onClick={(e: any) => e.stopPropagation()}
      >
        <title>Back View</title>
        {/* Base Body */}
        <path d="M100,20 A20,20 0 1,1 100,60 A20,20 0 1,1 100,20 M95,60 V75 H105 V60 M80,75 H120 L130,170 H70 Z M70,170 L80,380 H60 Z M130,170 L120,380 H140 Z M60,80 L50,180 H65 Z M140,80 L150,180 H135 Z" fill="hsl(var(--muted))" stroke="hsl(var(--muted-foreground))" strokeWidth="0.5"/>

        {/* Traps */}
        <MusclePath
          name="traps"
          isSelected={selectedMuscles.includes('traps')}
          onMuscleClick={handleClick}
          d="M90,78 C95,95 105,95 110,78 L115,100 H85 Z"
        />

        {/* Lats */}
         <MusclePath
          name="lats"
          isSelected={selectedMuscles.includes('lats')}
          onMuscleClick={handleClick}
          d="M82,100 L118,100 L125,160 H75 Z"
        />

        {/* Lower Back */}
        <MusclePath
          name="lower_back"
          isSelected={selectedMuscles.includes('lower_back')}
          onMuscleClick={handleClick}
          d="M88,140 H112 V165 H88 Z"
        />

        {/* Triceps */}
        <MusclePath
          name="triceps"
          isSelected={selectedMuscles.includes('triceps')}
          onMuscleClick={handleClick}
          d="M68,112 L80,108 V145 L68,150 Z M132,112 L120,108 V145 L132,150 Z"
        />
        
        {/* Glutes */}
        <MusclePath
          name="glutes"
          isSelected={selectedMuscles.includes('glutes')}
          onMuscleClick={handleClick}
          d="M75,168 H125 L120,200 H80 Z"
        />

        {/* Hamstrings */}
        <MusclePath
          name="hamstrings"
          isSelected={selectedMuscles.includes('hamstrings')}
          onMuscleClick={handleClick}
          d="M80,205 H120 L115,300 H85 Z"
        />

        {/* Calves */}
        <MusclePath
          name="calves"
          isSelected={selectedMuscles.includes('calves')}
          onMuscleClick={handleClick}
          d="M85,305 H115 L110,360 H90 Z"
        />
      </svg>
    </div>
  );
}
