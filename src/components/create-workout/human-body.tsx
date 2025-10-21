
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
      'cursor-pointer transition-all duration-200 ease-in-out fill-primary/20 hover:fill-primary/40',
      isSelected ? 'fill-primary/80' : 'fill-transparent',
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
                {/* Head */}
                <path d="M 80 20 L 120 20 L 125 55 L 75 55 Z" className="fill-muted" />
                {/* Neck */}
                <path d="M 90 55 L 110 55 L 110 65 L 90 65 Z" className="fill-muted" />
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 165 70 L 160 90 L 110 90 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 35 70 L 40 90 L 90 90 Z" />

                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M 50 90 L 150 90 L 140 150 L 60 150 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 165 70 L 175 70 L 175 150 L 160 150 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 35 70 L 25 70 L 25 150 L 40 150 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 150 L 175 150 L 175 210 L 160 210 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 150 L 25 150 L 25 210 L 40 210 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M 80 150 L 120 150 L 110 230 L 90 230 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 75 230 L 100 230 L 95 325 L 75 325 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 125 230 L 100 230 L 105 325 L 125 325 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 75 325 L 95 325 L 90 405 L 70 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 125 325 L 105 325 L 110 405 L 130 405 Z" />

                {/* Feet */}
                <path d="M 70 405 L 90 405 L 85 420 L 55 420 Z" className="fill-muted" />
                <path d="M 130 405 L 110 405 L 115 420 L 145 420 Z" className="fill-muted" />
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
                {/* Head */}
                <path d="M 80 20 L 120 20 L 125 55 L 75 55 Z" className="fill-muted" />
                {/* Neck */}
                <path d="M 90 55 L 110 55 L 110 65 L 90 65 Z" className="fill-muted" />

                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M 90 65 L 110 65 L 140 90 L 60 90 Z" />
                
                {/* Shoulders (Rear Delts) */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 165 70 L 160 90 L 110 90 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 35 70 L 40 90 L 90 90 Z" />

                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M 50 90 L 150 90 L 140 150 L 60 150 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 165 70 L 175 70 L 175 150 L 160 150 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 35 70 L 25 70 L 25 150 L 40 150 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 150 L 175 150 L 175 210 L 160 210 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 150 L 25 150 L 25 210 L 40 210 Z" />
                
                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M 80 150 L 120 150 L 110 230 L 90 230 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M 75 200 L 125 200 L 120 230 L 80 230 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 80 230 L 100 230 L 95 325 L 75 325 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 120 230 L 100 230 L 105 325 L 125 325 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 75 325 L 95 325 L 90 405 L 70 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 125 325 L 105 325 L 110 405 L 130 405 Z" />

                {/* Feet */}
                <path d="M 70 405 L 90 405 L 85 420 L 55 420 Z" className="fill-muted" />
                <path d="M 130 405 L 110 405 L 115 420 L 145 420 Z" className="fill-muted" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
