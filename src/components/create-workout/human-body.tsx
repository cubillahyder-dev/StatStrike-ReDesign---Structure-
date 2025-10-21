'use client';
import { cn } from '@/lib/utils';
import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
      'cursor-pointer transition-all duration-200 ease-in-out fill-transparent hover:fill-primary/30',
      isSelected ? 'fill-primary/70' : 'fill-transparent',
    )}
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
  
  const anatomyImage = PlaceHolderImages.find(img => img.id === 'human-anatomy');

  return (
    <div className="relative w-full max-w-[300px] mx-auto aspect-[1/1.6]">
        {anatomyImage && <Image 
            src={anatomyImage.imageUrl}
            alt={anatomyImage.description}
            fill
            className="object-contain pointer-events-none"
            data-ai-hint={anatomyImage.imageHint}
        />}
        <svg
            className="absolute top-0 left-0 w-full h-full"
            viewBox="0 0 500 800"
            xmlns="http://www.w3.org/2000/svg"
        >
        {/* Front View */}
        <g transform="translate(-25, 0)">
            {/* Chest */}
            <MusclePath
              name="chest"
              isSelected={selectedMuscles.includes('chest')}
              onMuscleClick={handleClick}
              d="M178 195 h 70 l 10 50 h -90 Z"
            />
            {/* Abs */}
            <MusclePath
              name="abs"
              isSelected={selectedMuscles.includes('abs')}
              onMuscleClick={handleClick}
              d="M190 248 h 45 v 70 h -45 Z"
            />
            {/* Shoulders */}
            <MusclePath
              name="shoulders"
              isSelected={selectedMuscles.includes('shoulders')}
              onMuscleClick={handleClick}
              d="M150 180 q 28 -10 32 10 l -12 25 q -20 -10 -20 -35 Z M285 180 q -28 -10 -32 10 l 12 25 q 20 -10 20 -35 Z"
            />
            {/* Biceps */}
            <MusclePath
              name="biceps"
              isSelected={selectedMuscles.includes('biceps')}
              onMuscleClick={handleClick}
              d="M138 230 l 18 -10 v 60 l -18 10 Z M296 230 l -18 -10 v 60 l 18 10 Z"
            />
            {/* Forearms */}
            <MusclePath
              name="forearms"
              isSelected={selectedMuscles.includes('forearms')}
              onMuscleClick={handleClick}
              d="M130 295 l 20 -5 v 60 l -20 0 Z M302 295 l -20 -5 v 60 l 20 0 Z"
            />
            {/* Quads */}
            <MusclePath
              name="quads"
              isSelected={selectedMuscles.includes('quads')}
              onMuscleClick={handleClick}
              d="M175 330 h 80 l -15 150 h -50 Z"
            />
            {/* Calves */}
            <MusclePath
              name="calves"
              isSelected={selectedMuscles.includes('calves')}
              onMuscleClick={handleClick}
              d="M180 500 h 60 l -10 100 h -40 Z"
            />
        </g>
        
        {/* Back View */}
        <g transform="translate(25, 0)">
            {/* Traps */}
            <MusclePath
              name="traps"
              isSelected={selectedMuscles.includes('traps')}
              onMuscleClick={handleClick}
              d="M400 180 l 25 30 l -50 0 Z"
            />
             {/* Lats */}
            <MusclePath
              name="lats"
              isSelected={selectedMuscles.includes('lats')}
              onMuscleClick={handleClick}
              d="M380 215 h 65 l -15 80 H 395 Z"
            />
            {/* Lower Back */}
            <MusclePath
              name="lower_back"
              isSelected={selectedMuscles.includes('lower_back')}
              onMuscleClick={handleClick}
              d="M402 298 h 45 v 30 h -45 Z"
            />
            {/* Triceps */}
            <MusclePath
              name="triceps"
              isSelected={selectedMuscles.includes('triceps')}
              onMuscleClick={handleClick}
              d="M350 230 l 20 -10 v 60 l -20 10 Z M460 230 l -20 -10 v 60 l 20 10 Z"
            />
            {/* Glutes */}
            <MusclePath
              name="glutes"
              isSelected={selectedMuscles.includes('glutes')}
              onMuscleClick={handleClick}
              d="M390 330 h 65 l -10 50 h -45 Z"
            />
            {/* Hamstrings */}
            <MusclePath
              name="hamstrings"
              isSelected={selectedMuscles.includes('hamstrings')}
              onMuscleClick={handleClick}
              d="M390 385 h 60 l -10 100 h -40 Z"
            />
            {/* Calves */}
            <MusclePath
              name="calves"
              isSelected={selectedMuscles.includes('calves')}
              onMuscleClick={handleClick}
              d="M395 500 h 50 l -5 100 h -40 Z"
            />
        </g>
      </svg>
    </div>
  );
}
