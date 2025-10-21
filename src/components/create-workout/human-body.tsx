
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
    strokeWidth="0.5"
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
        <div className="relative aspect-[250/600]">
           <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 200 450"
              xmlns="http://www.w3.org/2000/svg"
            >
            <g transform="translate(0, 0)">
                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M75 50 H 125 V 70 H 75 Z" />
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 70 H 75 V 100 H 50 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M125 70 H 150 V 100 H 125 Z" />
                
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M75 70 H 125 V 140 H 75 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M50 100 H 75 V 170 H 50 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M125 100 H 150 V 170 H 125 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M50 170 H 75 V 240 H 50 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M125 170 H 150 V 240 H 125 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M75 140 H 125 V 240 H 75 Z" />
                
                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M75 240 H 100 V 340 H 75 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M100 240 H 125 V 340 H 100 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M75 340 H 100 V 420 H 75 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 340 H 125 V 420 H 100 Z" />
            </g>
          </svg>
        </div>
      </div>
      
      {/* Back View */}
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Back</h3>
        <div className="relative aspect-[250/600]">
           <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 200 450"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g transform="translate(0, 0)">
                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M75 50 H 125 V 90 H 75 Z" />
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 70 H 75 V 100 H 50 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M125 70 H 150 V 100 H 125 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M75 90 H 125 V 180 H 75 Z" />
                
                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M50 100 H 75 V 170 H 50 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M125 100 H 150 V 170 H 125 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M50 170 H 75 V 240 H 50 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M125 170 H 150 V 240 H 125 Z" />
                
                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M75 180 H 125 V 240 H 75 Z" />

                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M75 240 H 100 V 280 H 75 Z" />
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M100 240 H 125 V 280 H 100 Z" />
                
                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M75 280 H 100 V 340 H 75 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M100 280 H 125 V 340 H 100 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M75 340 H 100 V 420 H 75 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 340 H 125 V 420 H 100 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
