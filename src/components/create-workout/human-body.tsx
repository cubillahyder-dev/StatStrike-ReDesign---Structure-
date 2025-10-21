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
    strokeWidth="1.5"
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 85C15 95, 20 135, 50 145 L 70 140 L 75 90 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M170 85C205 95, 200 135, 170 145 L 150 140 L 145 90 Z" />
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M80 110 C 90 112, 110 110, 110 110 C 110 110, 130 112, 140 110 L 135 170 C 130 190, 110 200, 110 200 C 110 200, 90 190, 85 170 Z" />
                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M45 145 C 30 165, 35 205, 50 215 L 70 210 L 75 145 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M175 145 C 190 165, 185 205, 170 215 L 150 210 L 145 145 Z" />
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M25 225 C 10 245, 15 285, 30 295 L 55 290 L 60 220 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M195 225 C 210 245, 205 285, 190 295 L 165 290 L 160 220 Z" />
                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M80 195 H 140 L 135 280 C 130 290, 110 295, 110 295 C 110 295, 90 290, 85 280 Z" />
                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M85 300 L 135 300 L 130 430 C 125 440, 110 445, 110 445 C 110 445, 95 440, 90 430 Z" />
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 450 L 70 520 L 100 520 L 100 450 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M135 450 L 150 520 L 120 520 L 120 450 Z" />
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
                  <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M60 90 C 70 120, 80 130, 80 130 H 140 C 140 130, 150 120, 160 90 L 140 85 L 110 100 L 80 85 Z" />
                  {/* Shoulders (Rear Delts) */}
                  <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M50 85C15 95, 20 135, 50 145 L 70 140 L 75 90 Z" />
                  <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M170 85C205 95, 200 135, 170 145 L 150 140 L 145 90 Z" />
                  {/* Triceps */}
                  <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M45 145 C 30 165, 35 205, 50 215 L 70 210 L 75 145 Z" />
                  <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M175 145 C 190 165, 185 205, 170 215 L 150 210 L 145 145 Z" />
                  {/* Forearms */}
                  <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M25 225 C 10 245, 15 285, 30 295 L 55 290 L 60 220 Z" />
                  <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M195 225 C 210 245, 205 285, 190 295 L 165 290 L 160 220 Z" />
                  {/* Lats */}
                  <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M80 135 C 60 170, 65 250, 80 270 L 90 260 L 90 135 Z" />
                  <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M140 135 C 160 170, 155 250, 140 270 L 130 260 L 130 135 Z" />
                  {/* Lower Back */}
                  <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M95 270 H 125 L 120 300 H 100 Z" />
                  {/* Glutes */}
                  <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M80 305 C 70 350, 90 370, 110 370 C 130 370, 150 350, 140 305 H 80 Z" />
                  {/* Hamstrings */}
                  <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M80 370 L 90 440 L 110 445 L 110 370 Z" />
                  <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M140 370 L 130 440 L 110 445 L 110 370 Z" />
                  {/* Calves */}
                  <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M85 450 L 70 520 L 100 520 L 100 450 Z" />
                  <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M135 450 L 150 520 L 120 520 L 120 450 Z" />
              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
