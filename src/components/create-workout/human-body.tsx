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
    <div className="flex flex-col sm:flex-row justify-center items-start gap-8 w-full">
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Front</h3>
        <div className="relative aspect-[250/500]">
          <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 250 550"
              xmlns="http://www.w3.org/2000/svg"
          >
            <g transform="translate(15, 20)">
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 85 L20 105 L25 135 L55 145 L70 140 L75 90 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M170 85 L200 105 L195 135 L165 145 L150 140 L145 90 Z" />
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M80 110 L110 110 L110 140 L135 170 L110 200 L85 170 Z M140 110 L110 110 L110 140 L85 170 L110 200 L135 170 Z" />
                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M50 145 L30 165 L35 205 L55 215 L70 210 L75 145 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M170 145 L190 165 L185 205 L165 215 L150 210 L145 145 Z" />
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M30 225 L15 245 L20 285 L40 295 L55 290 L60 220 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M190 225 L205 245 L200 285 L180 295 L165 290 L160 220 Z" />
                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M80 195 H 140 L 135 230 L 85 230 Z M80 235 H 140 L 135 270 L 85 270 Z M80 275 H 140 L 130 295 H 90 Z" />
                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M85 300 L 135 300 L 125 430 L 110 445 L 95 430 Z" />
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 450 L75 520 L105 520 L100 450 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M135 450 L145 520 L115 520 L120 450 Z" />
            </g>
          </svg>
        </div>
      </div>
      
      <div className="w-full max-w-[250px] text-center">
        <h3 className="text-lg font-semibold mb-2">Back</h3>
        <div className="relative aspect-[250/500]">
           <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 250 550"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g transform="translate(15, 20)">
                  {/* Traps */}
                  <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M80 90 L110 120 L140 90 L110 100 Z" />
                  <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M80 130 L110 120 L140 130 L110 160 Z" />
                  {/* Shoulders (Rear Delts) */}
                  <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 85 L20 105 L25 135 L55 145 L70 140 L75 90 Z" />
                  <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M170 85 L200 105 L195 135 L165 145 L150 140 L145 90 Z" />
                  {/* Triceps */}
                  <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M50 145 L30 165 L35 205 L55 215 L70 210 L75 145 Z" />
                  <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M170 145 L190 165 L185 205 L165 215 L150 210 L145 145 Z" />
                  {/* Forearms */}
                  <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M30 225 L15 245 L20 285 L40 295 L55 290 L60 220 Z" />
                  <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M190 225 L205 245 L200 285 L180 295 L165 290 L160 220 Z" />
                  {/* Lats */}
                  <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M80 160 L65 250 L90 270 L90 160 Z" />
                  <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M140 160 L155 250 L130 270 L130 160 Z" />
                  {/* Lower Back */}
                  <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M95 275 H 125 L 120 300 H 100 Z" />
                  {/* Glutes */}
                  <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M80 305 L70 350 L110 370 L110 305 Z" />
                  <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M140 305 L150 350 L110 370 L110 305 Z" />
                  {/* Hamstrings */}
                  <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M80 370 L90 440 L110 445 L110 370 Z" />
                  <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M140 370 L130 440 L110 445 L110 370 Z" />
                  {/* Calves */}
                  <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 450 L75 520 L105 520 L100 450 Z" />
                  <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M135 450 L145 520 L115 520 L120 450 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
