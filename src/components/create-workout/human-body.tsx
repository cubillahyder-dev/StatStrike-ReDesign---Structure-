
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
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M55,90 C50,110 50,85 70,65 L85,65 L85,85 C90,85 90,95 85,95z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M145,90 C150,110 150,85 130,65 L115,65 L115,85 C110,85 110,95 115,95z" />
                
                {/* Chest */}
                <MusclePath name="chest" isSelected={selectedMuscles.includes('chest')} onMuscleClick={handleClick} d="M100,85 C115,85 120,150 100,150 C80,150 85,85 100,85Z" />

                {/* Biceps */}
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M70,95 C80,110 80,140 70,155 L55,155 C50,140 50,110 55,95 Z" />
                <MusclePath name="biceps" isSelected={selectedMuscles.includes('biceps')} onMuscleClick={handleClick} d="M130,95 C120,110 120,140 130,155 L145,155 C150,140 150,110 145,95 Z" />
                
                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M55,160 L70,160 L65,225 L50,225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M145,160 L130,160 L135,225 L150,225 Z" />
                
                {/* Abs */}
                <MusclePath name="abs" isSelected={selectedMuscles.includes('abs')} onMuscleClick={handleClick} d="M85,158 L115,158 L110,230 L90,230 Z" />

                {/* Quads */}
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M75,230 L95,230 L90,325 L70,325 Z" />
                <MusclePath name="quads" isSelected={selectedMuscles.includes('quads')} onMuscleClick={handleClick} d="M125,230 L105,230 L110,325 L130,325 Z" />
                
                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M70,325 L90,325 L85,405 L75,405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M130,325 L110,325 L115,405 L125,405 Z" />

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
                <MusclePath name="traps" isSelected={selectedMuscles.includes('traps')} onMuscleClick={handleClick} d="M85,65 L115,65 L120,90 L80,90 Z" />
                
                {/* Shoulders (Rear Delts) */}
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M70,65 C50,85 50,110 55,90 L80,90 L85,65Z" />
                <MusclePath name="shoulders" isSelected={selectedMuscles.includes('shoulders')} onMuscleClick={handleClick} d="M130,65 C150,85 150,110 145,90 L120,90 L115,65Z" />

                {/* Lats */}
                <MusclePath name="lats" isSelected={selectedMuscles.includes('lats')} onMuscleClick={handleClick} d="M80,90 L120,90 L130,155 L70,155 Z" />

                {/* Triceps */}
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M55,95 C50,110 50,140 55,155 L70,155 C80,140 80,110 70,95 Z" />
                <MusclePath name="triceps" isSelected={selectedMuscles.includes('triceps')} onMuscleClick={handleClick} d="M145,95 C150,110 150,140 145,155 L130,155 C120,140 120,110 130,95 Z" />

                {/* Forearms */}
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M50,160 L65,160 L70,225 L50,225 Z" />
                <MusclePath name="forearms" isSelected={selectedMuscles.includes('forearms')} onMuscleClick={handleClick} d="M150,160 L135,160 L130,225 L150,225 Z" />

                {/* Lower Back */}
                <MusclePath name="lower_back" isSelected={selectedMuscles.includes('lower_back')} onMuscleClick={handleClick} d="M85,155 L115,155 L110,230 L90,230 Z" />
                
                {/* Glutes */}
                <MusclePath name="glutes" isSelected={selectedMuscles.includes('glutes')} onMuscleClick={handleClick} d="M80,230 L120,230 L110,265 L90,265 Z" />

                {/* Hamstrings */}
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M75,265 L95,265 L90,325 L70,325 Z" />
                <MusclePath name="hamstrings" isSelected={selectedMuscles.includes('hamstrings')} onMuscleClick={handleClick} d="M125,265 L105,265 L110,325 L130,325 Z" />

                {/* Calves */}
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M70,325 L90,325 L85,405 L75,405 Z" />
                <MusclePath name="calves" isSelected={selectedMuscles.includes('calves')} onMuscleClick={handleClick} d="M130,325 L110,325 L115,405 L125,405 Z" />

              </g>
            </svg>
        </div>
      </div>
    </div>
  );
}
