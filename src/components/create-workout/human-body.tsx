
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
              <path d="M75 40 H 125 V 80 H 75 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />

              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M60 80 H 140 V 95 H 60 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M30 95 H 60 V 155 H 30 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M140 95 H 170 V 155 H 140 Z" />
              
              {/* Biceps */}
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M30 155 H 60 V 225 H 30 Z" />
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M140 155 H 170 V 225 H 140 Z" />
              
              {/* Chest */}
              <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M60 95 H 140 V 175 H 60 Z" />

              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M30 225 H 60 V 285 H 30 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M140 225 H 170 V 285 H 140 Z" />

              {/* Abs */}
              <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M60 175 H 140 V 255 H 60 Z" />
              
              {/* Quads */}
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M60 255 H 100 V 365 H 60 Z" />
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M100 255 H 140 V 365 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M60 365 H 100 V 445 H 60 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 365 H 140 V 445 H 100 Z" />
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
              <path d="M75 40 H 125 V 80 H 75 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />
            
              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M60 80 H 140 V 115 H 60 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M30 95 H 60 V 155 H 30 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M140 95 H 170 V 155 H 140 Z" />

              {/* Triceps */}
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M30 155 H 60 V 225 H 30 Z" />
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M140 155 H 170 V 225 H 140 Z" />

              {/* Lats */}
              <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M60 115 H 140 V 195 H 60 Z" />
              
              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M30 225 H 60 V 285 H 30 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M140 225 H 170 V 285 H 140 Z" />
              
              {/* Lower Back */}
              <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M60 195 H 140 V 255 H 60 Z" />

              {/* Glutes */}
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M60 255 H 100 V 305 H 60 Z" />
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M100 255 H 140 V 305 H 100 Z" />
              
              {/* Hamstrings */}
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M60 305 H 100 V 385 H 60 Z" />
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M100 305 H 140 V 385 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M60 385 H 100 V 445 H 60 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 385 H 140 V 445 H 100 Z" />
            </g>
          </svg>
      </div>
    </div>
  );
}
