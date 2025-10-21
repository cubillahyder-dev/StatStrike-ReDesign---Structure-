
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
      isSelected ? 'fill-primary/80' : 'fill-transparent hover:fill-primary/20',
    )}
    stroke="hsl(var(--foreground))"
    strokeWidth="1"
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
    <div className="flex flex-col items-center justify-center gap-8 w-full md:flex-row md:gap-16">
      {/* Front View */}
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Front</h3>
        <svg
            className="w-full h-full"
            viewBox="0 0 200 500"
            xmlns="http://www.w3.org/2000/svg"
          >
          <g>
              {/* Head */}
              <path d="M75 50 H 125 V 80 H 75 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />

              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M65 80 H 135 V 95 H 65 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M25 95 H 65 V 135 H 25 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M135 95 H 175 V 135 H 135 Z" />
              
              {/* Biceps */}
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M25 135 H 65 V 205 H 25 Z" />
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M135 135 H 175 V 205 H 135 Z" />
              
              {/* Chest */}
              <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M65 95 H 135 V 165 H 65 Z" />

              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M25 205 H 65 V 275 H 25 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M135 205 H 175 V 275 H 135 Z" />

              {/* Abs */}
              <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M65 165 H 135 V 235 H 65 Z" />
              
              {/* Quads */}
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M65 235 H 100 V 355 H 65 Z" />
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M100 235 H 135 V 355 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M65 355 H 100 V 455 H 65 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 355 H 135 V 455 H 100 Z" />
          </g>
        </svg>
      </div>
      
      {/* Back View */}
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Back</h3>
         <svg
            className="w-full h-full"
            viewBox="0 0 200 500"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g>
              {/* Head */}
              <path d="M75 50 H 125 V 80 H 75 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />
            
              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M65 80 H 135 V 105 H 65 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M25 95 H 65 V 135 H 25 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M135 95 H 175 V 135 H 135 Z" />

              {/* Triceps */}
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M25 135 H 65 V 205 H 25 Z" />
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M135 135 H 175 V 205 H 135 Z" />

              {/* Lats */}
              <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M65 105 H 135 V 185 H 65 Z" />
              
              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M25 205 H 65 V 275 H 25 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M135 205 H 175 V 275 H 135 Z" />
              
              {/* Lower Back */}
              <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M65 185 H 135 V 235 H 65 Z" />

              {/* Glutes */}
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M65 235 H 100 V 285 H 65 Z" />
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M100 235 H 135 V 285 H 100 Z" />
              
              {/* Hamstrings */}
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M65 285 H 100 V 375 H 65 Z" />
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M100 285 H 135 V 375 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M65 375 H 100 V 455 H 65 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 375 H 135 V 455 H 100 Z" />
            </g>
          </svg>
      </div>
    </div>
  );
}
