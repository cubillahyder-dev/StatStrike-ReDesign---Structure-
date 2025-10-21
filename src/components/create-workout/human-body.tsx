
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 165 65 L 160 85 L 110 85 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 35 65 L 40 85 L 90 85 Z" />

                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M 40 85 L 160 85 L 150 155 L 50 155 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 160 85 L 180 85 L 180 155 L 160 155 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 40 85 L 20 85 L 20 155 L 40 155 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 155 L 180 155 L 180 225 L 160 225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 155 L 20 155 L 20 225 L 40 225 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M 80 155 L 120 155 L 110 230 L 90 230 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 70 230 L 100 230 L 90 325 L 60 325 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 130 230 L 100 230 L 110 325 L 140 325 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 75 325 L 95 325 L 90 405 L 70 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 125 325 L 105 325 L 110 405 L 130 405 Z" />

                {/* Feet */}
                <path d="M 70 405 L 90 405 L 85 420 L 45 420 Z" className="fill-muted" />
                <path d="M 130 405 L 110 405 L 115 420 L 155 420 Z" className="fill-muted" />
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 110 65 L 165 65 L 160 85 L 110 85 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 90 65 L 35 65 L 40 85 L 90 85 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M 40 85 L 160 85 L 150 155 L 50 155 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 160 85 L 180 85 L 180 155 L 160 155 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 40 85 L 20 85 L 20 155 L 40 155 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 155 L 180 155 L 180 225 L 160 225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 155 L 20 155 L 20 225 L 40 225 Z" />
                
                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M 80 155 L 120 155 L 110 230 L 90 230 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M 75 230 L 125 230 L 120 250 L 80 250 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 70 250 L 100 250 L 90 325 L 60 325 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 130 250 L 100 250 L 110 325 L 140 325 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 75 325 L 95 325 L 90 405 L 70 405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 125 325 L 105 325 L 110 405 L 130 405 Z" />

                {/* Feet */}
                <path d="M 70 405 L 90 405 L 85 420 L 45 420 Z" className="fill-muted" />
                <path d="M 130 405 L 110 405 L 115 420 L 155 420 Z" className="fill-muted" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
