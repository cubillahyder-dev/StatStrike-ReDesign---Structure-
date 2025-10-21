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
    <div className="relative w-full max-w-[400px] mx-auto aspect-[1024/924]">
        {anatomyImage && <Image 
            src={anatomyImage.imageUrl}
            alt={anatomyImage.description}
            fill
            className="object-contain pointer-events-none"
            data-ai-hint={anatomyImage.imageHint}
        />}
        <svg
            className="absolute top-0 left-0 w-full h-full"
            viewBox="0 0 1024 924"
            xmlns="http://www.w3.org/2000/svg"
        >
        {/* Front View */}
        <g>
            {/* Chest */}
            <MusclePath
              name="chest"
              isSelected={selectedMuscles.includes('chest')}
              onMuscleClick={handleClick}
              d="M178 220 h 155 l -3 80 H 180 Z"
            />
            {/* Abs */}
            <MusclePath
              name="abs"
              isSelected={selectedMuscles.includes('abs')}
              onMuscleClick={handleClick}
              d="M200 300 h 110 v 100 H 200 Z"
            />
            {/* Shoulders */}
            <MusclePath
              name="shoulders"
              isSelected={selectedMuscles.includes('shoulders')}
              onMuscleClick={handleClick}
              d="M140 210 q 40 -15 45 15 L 173 250 q -30 -15 -33 -40 Z M375 210 q -40 -15 -45 15 L 342 250 q 30 -15 33 -40 Z"
            />
            {/* Biceps */}
            <MusclePath
              name="biceps"
              isSelected={selectedMuscles.includes('biceps')}
              onMuscleClick={handleClick}
              d="M118 260 l 40 -15 v 80 l -40 10 Z M392 260 l -40 -15 v 80 l 40 10 Z"
            />
            {/* Forearms */}
            <MusclePath
              name="forearms"
              isSelected={selectedMuscles.includes('forearms')}
              onMuscleClick={handleClick}
              d="M90 350 l 45 -10 v 90 l -45 -5 Z M420 350 l -45 -10 v 90 l 45 -5 Z"
            />
            {/* Quads */}
            <MusclePath
              name="quads"
              isSelected={selectedMuscles.includes('quads')}
              onMuscleClick={handleClick}
              d="M170 410 h 170 l -30 200 H 200 Z"
            />
            {/* Calves */}
            <MusclePath
              name="calves"
              isSelected={selectedMuscles.includes('calves')}
              onMuscleClick={handleClick}
              d="M190 640 h 130 l -20 150 H 210 Z"
            />
        </g>
        
        {/* Back View */}
        <g>
            {/* Traps */}
            <MusclePath
              name="traps"
              isSelected={selectedMuscles.includes('traps')}
              onMuscleClick={handleClick}
              d="M660 210 l 45 40 H 615 Z M820 210 l -45 40 H 865 Z"
            />
             {/* Lats */}
            <MusclePath
              name="lats"
              isSelected={selectedMuscles.includes('lats')}
              onMuscleClick={handleClick}
              d="M620 255 H 850 L 820 370 H 650 Z"
            />
            {/* Lower Back */}
            <MusclePath
              name="lower_back"
              isSelected={selectedMuscles.includes('lower_back')}
              onMuscleClick={handleClick}
              d="M690 375 h 90 v 40 H 690 Z"
            />
            {/* Triceps */}
            <MusclePath
              name="triceps"
              isSelected={selectedMuscles.includes('triceps')}
              onMuscleClick={handleClick}
              d="M588 260 l 40 -15 v 80 l -40 10 Z M882 260 l -40 -15 v 80 l 40 10 Z"
            />
            {/* Glutes */}
            <MusclePath
              name="glutes"
              isSelected={selectedMuscles.includes('glutes')}
              onMuscleClick={handleClick}
              d="M650 420 h 170 l -15 80 H 665 Z"
            />
            {/* Hamstrings */}
            <MusclePath
              name="hamstrings"
              isSelected={selectedMuscles.includes('hamstrings')}
              onMuscleClick={handleClick}
              d="M660 505 h 150 l -15 130 H 675 Z"
            />
            {/* Calves */}
            <MusclePath
              name="calves"
              isSelected={selectedMuscles.includes('calves')}
              onMuscleClick={handleClick}
              d="M680 650 h 110 l -10 140 H 690 Z"
            />
        </g>
      </svg>
    </div>
  );
}
