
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 175 65 L 170 85 L 110 85 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 25 65 L 30 85 L 90 85 Z" />

                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M 30 85 L 170 85 L 150 155 L 50 155 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 170 85 L 190 85 L 190 155 L 170 155 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 30 85 L 10 85 L 10 155 L 30 155 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 170 155 L 190 155 L 190 225 L 170 225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 30 155 L 10 155 L 10 225 L 30 155 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M 80 155 L 120 155 L 110 230 L 90 230 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 60 230 L 90 230 L 80 325 L 50 325 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 140 230 L 110 230 L 120 325 L 150 325 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 65 325 L 85 325 L 80 405 L 60 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 135 325 L 115 325 L 120 405 L 140 405 Z" />

                {/* Feet */}
                <path d="M 60 405 L 80 405 L 75 420 L 35 420 Z" className="fill-muted" />
                <path d="M 140 405 L 120 405 L 125 420 L 165 420 Z" className="fill-muted" />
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 175 65 L 170 85 L 110 85 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 25 65 L 30 85 L 90 85 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M 30 85 L 170 85 L 150 155 L 50 155 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 170 85 L 190 85 L 190 155 L 170 155 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 30 85 L 10 85 L 10 155 L 30 155 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 170 155 L 190 155 L 190 225 L 170 225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 30 155 L 10 155 L 10 225 L 30 155 Z" />
                
                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M 80 155 L 120 155 L 110 230 L 90 230 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M 65 230 L 135 230 L 130 250 L 70 250 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 60 250 L 90 250 L 80 325 L 50 325 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 140 250 L 110 250 L 120 325 L 150 325 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 65 325 L 85 325 L 80 405 L 60 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 135 325 L 115 325 L 120 405 L 140 405 Z" />

                {/* Feet */}
                <path d="M 60 405 L 80 405 L 75 420 L 35 420 Z" className="fill-muted" />
                <path d="M 140 405 L 120 405 L 125 420 L 165 420 Z" className="fill-muted" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}

    