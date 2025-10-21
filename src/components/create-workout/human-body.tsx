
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
            viewBox="0 0 200 450"
            xmlns="http://www.w3.org/2000/svg"
          >
          <g>
              {/* Head */}
              <path d="M80 50 H 120 V 80 H 80 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />

              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M70 80 H 130 V 90 H 70 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M40 90 H 70 V 120 H 40 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M130 90 H 160 V 120 H 130 Z" />
              
              {/* Biceps */}
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M40 120 H 70 V 180 H 40 Z" />
              <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M130 120 H 160 V 180 H 130 Z" />
              
              {/* Chest */}
              <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M70 90 H 130 V 150 H 70 Z" />

              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M40 180 H 70 V 240 H 40 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M130 180 H 160 V 240 H 130 Z" />

              {/* Abs */}
              <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M70 150 H 130 V 210 H 70 Z" />
              
              {/* Quads */}
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M70 210 H 100 V 310 H 70 Z" />
              <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M100 210 H 130 V 310 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M70 310 H 100 V 410 H 70 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 310 H 130 V 410 H 100 Z" />
          </g>
        </svg>
      </div>
      
      {/* Back View */}
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Back</h3>
         <svg
            className="w-full h-full"
            viewBox="0 0 200 450"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g>
              {/* Head */}
              <path d="M80 50 H 120 V 80 H 80 Z" stroke="hsl(var(--foreground))" strokeWidth="1" fill="transparent" />
            
              {/* Traps */}
              <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M70 80 H 130 V 100 H 70 Z" />
              
              {/* Shoulders */}
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M40 90 H 70 V 120 H 40 Z" />
              <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M130 90 H 160 V 120 H 130 Z" />

              {/* Triceps */}
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M40 120 H 70 V 180 H 40 Z" />
              <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M130 120 H 160 V 180 H 130 Z" />

              {/* Lats */}
              <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M70 100 H 130 V 170 H 70 Z" />
              
              {/* Forearms */}
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M40 180 H 70 V 240 H 40 Z" />
              <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M130 180 H 160 V 240 H 130 Z" />
              
              {/* Lower Back */}
              <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M70 170 H 130 V 210 H 70 Z" />

              {/* Glutes */}
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M70 210 H 100 V 250 H 70 Z" />
              <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M100 210 H 130 V 250 H 100 Z" />
              
              {/* Hamstrings */}
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M70 250 H 100 V 330 H 70 Z" />
              <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M100 250 H 130 V 330 H 100 Z" />
              
              {/* Calves */}
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M70 330 H 100 V 410 H 70 Z" />
              <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 330 H 130 V 410 H 100 Z" />
            </g>
          </svg>
      </div>
    </div>
  );
}

    