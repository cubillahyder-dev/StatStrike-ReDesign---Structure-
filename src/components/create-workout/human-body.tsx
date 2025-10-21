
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
                <path d="M75,55 L125,55 L125,65 L145,90 C150,110 145,140 135,225 L125,405 L155,420 L150,405 L115,405 L110,325 L105,230 L100,145 L115,85 C115,85 150,85 150,65 L130,65 L120,20 L80,20 L70,65 L50,65 C50,85 85,85 85,85 L100,145 L95,230 L90,325 L85,405 L50,405 L45,420 L50,405 L75,405 L65,225 C55,140 50,110 55,90 L75,65 Z" className="fill-muted/50" stroke="hsl(var(--border))" strokeWidth="0.5"/>
                
                {/* Shoulders */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M75,65 C50,65 50,85 70,85 L85,85 L85,65 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M125,65 C150,65 150,85 130,85 L115,85 L115,65 Z" />
                
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M85,85 L115,85 L115,85 C115,105, 110,135, 100,145 C90,135, 85,105, 85,85 Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 70 85 L 55 90 C 50 110, 55 140, 70 150 L 70 85 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M 130 85 L 145 90 C 150 110, 145 140, 130 150 L 130 85 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 70 150 C 50 160, 50 200, 65 225 L 70 150 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 130 150 C 150 160, 150 200, 135 225 L 130 150 Z" />
                
                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M85,148 L115,148 L110,230 L90,230 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 75 230 L 95 230 L 90 325 L 70 325 C 70 300, 75 250, 75 230 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M 125 230 L 105 230 L 110 325 L 130 325 C 130 300, 125 250, 125 230 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 70 325 L 90 325 L 85 405 L 75 405 C 70 380, 65 350, 70 325 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 130 325 L 110 325 L 115 405 L 125 405 C 130 380, 135 350, 130 325 Z" />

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
                <path d="M75,55 L125,55 L125,65 L145,90 C150,110 145,140 135,225 L125,405 L155,420 L150,405 L115,405 L110,325 L105,265 C115,265 125,250 120,230 L130,155 L120,90 L115,85 C115,85 150,85 150,65 L130,65 L120,20 L80,20 L70,65 L50,65 C50,85 85,85 85,85 L80,90 L70,155 L80,230 C75,250 85,265 95,265 L90,325 L85,405 L50,405 L45,420 L50,405 L75,405 L65,225 C55,140 50,110 55,90 L75,65 Z" className="fill-muted/50" stroke="hsl(var(--border))" strokeWidth="0.5"/>

                {/* Traps */}
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M90,65 L110,65 L120,90 L80,90 Z" />
                
                {/* Shoulders (Rear Delts) */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M70,65 C50,65 50,85 70,85 L80,90 L85,65 Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M130,65 C150,65 150,85 130,85 L120,90 L115,65 Z" />
                
                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M80,90 L120,90 L130,155 L70,155 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 70 85 L 55 90 C 50 110, 55 140, 70 150 L 70 85 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M 130 85 L 145 90 C 150 110, 145 140, 130 150 L 130 85 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 70 150 C 50 160, 50 200, 65 225 L 70 150 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M 130 150 C 150 160, 150 200, 135 225 L 130 150 Z" />

                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M85,155 L115,155 L110,230 L90,230 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M80,230 L120,230 C125,250, 115,265, 100,265 C85,265, 75,250, 80,230 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 75 265 L 95 265 L 90 325 L 70 325 C 70 300, 75 285, 75 265 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M 125 265 L 105 265 L 110 325 L 130 325 C 130 300, 125 285, 125 265 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 70 325 L 90 325 L 85 405 L 75 405 C 70 380, 65 350, 70 325 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M 130 325 L 110 325 L 115 405 L 125 405 C 130 380, 135 350, 130 325 Z" />

              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
