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
    <div className="flex flex-col sm:flex-row justify-center items-start gap-8 w-full">
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Front</h3>
        <div className="relative aspect-[250/500]">
          <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 200 400"
              xmlns="http://www.w3.org/2000/svg"
          >
            <g transform="translate(0, 0)">
                {/* Head */}
                <path d="M 85 20 L 115 20 L 120 45 L 80 45 Z" className="fill-muted" />
                {/* Neck */}
                <path d="M 90 45 L 110 45 L 110 55 L 90 55 Z" className="fill-muted" />

                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 75 55 L 40 70 L 45 95 L 75 90 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 125 55 L 160 70 L 155 95 L 125 90 Z" />
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M 75 95 L 100 95 L 100 130 L 75 130 Z" />
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M 125 95 L 100 95 L 100 130 L 125 130 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 45 95 L 55 140 L 40 140 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 155 95 L 145 140 L 160 140 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 140 L 50 190 L 35 190 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 140 L 150 190 L 165 190 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M 80 135 L 120 135 L 115 185 L 85 185 Z" />
                
                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 80 190 L 120 190 L 110 300 L 85 300 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 85 305 L 100 305 L 95 360 L 80 360 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 115 305 L 100 305 L 105 360 L 120 360 Z" />
            </g>
          </svg>
        </div>
      </div>
      
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Back</h3>
        <div className="relative aspect-[250/500]">
           <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 200 400"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g transform="translate(0, 0)">
                {/* Head */}
                <path d="M 85 20 L 115 20 L 120 45 L 80 45 Z" className="fill-muted" />
                {/* Neck */}
                <path d="M 90 45 L 110 45 L 110 55 L 90 55 Z" className="fill-muted" />

                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M 90 55 L 110 55 L 120 80 L 80 80 Z" />
                
                {/* Shoulders (Rear Delts) */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 80 55 L 40 70 L 45 95 L 80 80 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M 120 55 L 160 70 L 155 95 L 120 80 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 45 95 L 55 140 L 40 140 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 155 95 L 145 140 L 160 140 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 40 140 L 50 190 L 35 190 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 160 140 L 150 190 L 165 190 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M 80 85 L 120 85 L 120 150 L 80 150 Z" />

                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M 90 150 L 110 150 L 110 185 L 90 185 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M 80 190 L 120 190 L 115 220 L 85 220 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 85 225 L 115 225 L 105 300 L 90 300 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 90 305 L 100 305 L 95 360 L 85 360 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 110 305 L 100 305 L 105 360 L 115 360 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
