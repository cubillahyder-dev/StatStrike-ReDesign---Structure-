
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
                <path d="M100 20 C 95 20, 90 25, 90 35 L 90 45 L 110 45 L 110 35 C 110 25, 105 20, 100 20 Z M90 45 L 80 55 L 75 70 L 60 80 L 40 120 L 40 220 L 70 240 L 85 250 L 85 350 L 90 430 L 100 440 L 110 430 L 115 350 L 115 250 L 130 240 L 160 220 L 160 120 L 140 80 L 125 70 L 120 55 L 110 45 Z" className="fill-muted/50" stroke="hsl(var(--border))" strokeWidth="0.5"/>
                
                {/* Traps (Neck) */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M90 45 L 110 45 L 115 55 L 85 55 Z" />

                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M85 55 L 60 80 L 75 90 L 90 70 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M115 55 L 140 80 L 125 90 L 110 70 Z" />

                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M90 75 L 110 75 L 110 150 L 90 150 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M75 90 L 60 110 L 70 160 L 85 150 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M125 90 L 140 110 L 130 160 L 115 150 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M70 160 L 50 180 L 55 220 L 70 210 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M130 160 L 150 180 L 145 220 L 130 210 Z" />

                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M90 155 L 110 155 L 110 240 L 90 240 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M85 250 L 98 250 L 98 350 L 85 350 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M102 250 L 115 250 L 115 350 L 102 350 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 360 L 98 360 L 98 420 L 85 420 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M102 360 L 115 360 L 115 420 L 102 420 Z" />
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
                <path d="M100 20 C 95 20, 90 25, 90 35 L 90 45 L 110 45 L 110 35 C 110 25, 105 20, 100 20 Z M90 45 L 80 55 L 75 70 L 60 80 L 40 120 L 40 220 L 70 240 L 85 250 L 85 350 L 90 430 L 100 440 L 110 430 L 115 350 L 115 250 L 130 240 L 160 220 L 160 120 L 140 80 L 125 70 L 120 55 L 110 45 Z" className="fill-muted/50" stroke="hsl(var(--border))" strokeWidth="0.5"/>

                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M90 45 L 110 45 L 115 70 L 85 70 Z" />

                {/* Shoulders (Rear Delts) */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M85 55 L 60 80 L 75 90 L 90 70 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M115 55 L 140 80 L 125 90 L 110 70 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M85 70 L 115 70 L 125 180 L 75 180 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M75 90 L 60 110 L 70 160 L 85 150 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M125 90 L 140 110 L 130 160 L 115 150 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M70 160 L 50 180 L 55 220 L 70 210 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M130 160 L 150 180 L 145 220 L 130 210 Z" />

                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M90 185 L 110 185 L 110 235 L 90 235 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M85 240 L 98 240 L 98 280 L 85 280 Z" />
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M102 240 L 115 240 L 115 280 L 102 280 Z" />
                
                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M85 285 L 98 285 L 98 350 L 85 350 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M102 285 L 115 285 L 115 350 L 102 350 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 360 L 98 360 L 98 420 L 85 420 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M102 360 L 115 360 L 115 420 L 102 420 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
