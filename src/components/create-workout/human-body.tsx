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
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M80 45 L 120 45 L 125 60 L 75 60 Z" />
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M75 60 L 125 60 L 140 80 L 60 80 Z" />
                
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M85 80 H 115 V 150 H 85 Z" />
                
                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M60 80 L 85 80 L 85 150 L 60 150 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M115 80 L 140 80 L 140 150 L 115 150 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M60 150 L 85 150 L 85 220 L 60 220 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M115 150 L 140 150 L 140 220 L 115 220 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M85 150 H 115 V 230 H 85 Z" />
                
                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M80 230 L 100 230 L 100 350 L 80 350 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M100 230 L 120 230 L 120 350 L 100 350 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M80 350 L 100 350 L 100 420 L 80 420 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 350 L 120 350 L 120 420 L 100 420 Z" />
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
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M80 45 L 120 45 L 130 80 L 70 80 Z" />
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M70 80 L 130 80 L 140 100 L 60 100 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M80 100 H 120 V 230 H 80 Z" />
                
                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M60 100 L 80 100 L 80 170 L 60 170 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M120 100 L 140 100 L 140 170 L 120 170 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M60 170 L 80 170 L 80 240 L 60 240 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M120 170 L 140 170 L 140 240 L 120 240 Z" />
                
                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M85 230 H 115 V 250 H 85 V 230 Z" />

                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M80 250 L 100 250 L 100 285 L 80 285 Z" />
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M100 250 L 120 250 L 120 285 L 100 285 Z" />
                
                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M80 285 L 100 285 L 100 350 L 80 350 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M100 285 L 120 285 L 120 350 L 100 350 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M80 350 L 100 350 L 100 420 L 80 420 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M100 350 L 120 350 L 120 420 L 100 420 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
