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
      isSelected ? 'fill-primary/60' : 'fill-transparent',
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
    <div className="relative w-full max-w-[400px] mx-auto aspect-[1024/924]">
        <svg
            className="absolute top-0 left-0 w-full h-full"
            viewBox="0 0 500 500"
            xmlns="http://www.w3.org/2000/svg"
        >
        {/* Front View */}
        <g transform="translate(-150, -100)">
            {/* Shoulders */}
            <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M110 115 C 80 130, 80 170, 110 180 L 130 175 L 135 120 Z" />
            <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M290 115 C 320 130, 320 170, 290 180 L 270 175 L 265 120 Z" />
            {/* Chest */}
            <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M140 140 C 150 142, 190 130, 200 135 C 210 130, 250 142, 260 140 L 255 200 C 250 220, 200 230, 200 230 C 200 230, 150 220, 145 200 Z" />
            {/* Biceps */}
            <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M105 180 C 90 200, 95 240, 110 250 L 130 245 L 135 180 Z" />
            <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M295 180 C 310 200, 305 240, 290 250 L 270 245 L 265 180 Z" />
            {/* Forearms */}
            <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M85 260 C 70 280, 75 320, 90 330 L 115 325 L 120 255 Z" />
            <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M315 260 C 330 280, 325 320, 310 330 L 285 325 L 280 255 Z" />
            {/* Abs */}
            <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M160 225 H 240 L 235 310 C 230 320, 200 325, 200 325 C 200 325, 170 320, 165 310 Z" />
            {/* Quads */}
            <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M140 330 L 160 330 L 170 450 L 140 450 Z" />
            <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M260 330 L 240 330 L 230 450 L 260 450 Z" />
            <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M165 330 H 235 L 225 460 C 220 470, 200 475, 200 475 C 200 475, 180 470, 175 460 Z" />
            {/* Calves */}
            <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M165 480 L 150 550 L 180 550 L 180 480 Z" />
            <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M235 480 L 250 550 L 220 550 L 220 480 Z" />
        </g>
        
        {/* Back View */}
        <g transform="translate(150, -100)">
            {/* Traps */}
            <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M120 120 C 130 150, 150 160, 150 160 H 250 C 250 160, 270 150, 280 120 L 240 115 L 200 130 L 160 115 Z" />
            {/* Shoulders (Rear Delts) */}
            <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M110 115 C 80 130, 80 170, 110 180 L 130 175 L 135 120 Z" />
            <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M290 115 C 320 130, 320 170, 290 180 L 270 175 L 265 120 Z" />
            {/* Triceps */}
            <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M105 180 C 90 200, 95 240, 110 250 L 130 245 L 135 180 Z" />
            <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M295 180 C 310 200, 305 240, 290 250 L 270 245 L 265 180 Z" />
            {/* Forearms */}
            <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M85 260 C 70 280, 75 320, 90 330 L 115 325 L 120 255 Z" />
            <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M315 260 C 330 280, 325 320, 310 330 L 285 325 L 280 255 Z" />
            {/* Lats */}
            <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M140 165 C 120 200, 125 280, 150 300 L 170 290 L 170 165 Z" />
            <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M260 165 C 280 200, 275 280, 250 300 L 230 290 L 230 165 Z" />
            {/* Lower Back */}
            <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M175 300 H 225 L 220 330 H 180 Z" />
            {/* Glutes */}
            <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M150 335 C 140 380, 170 400, 200 400 C 230 400, 260 380, 250 335 H 150 Z" />
            {/* Hamstrings */}
            <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M160 400 L 170 470 L 200 475 L 200 400 Z" />
            <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M240 400 L 230 470 L 200 475 L 200 400 Z" />
            {/* Calves */}
            <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M165 480 L 150 550 L 180 550 L 180 480 Z" />
            <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M235 480 L 250 550 L 220 550 L 220 480 Z" />
        </g>
      </svg>
    </div>
  );
}

    