import { PlaceHolderImages } from '@/lib/placeholder-images';

type Exercise = {
  name: string;
  duration: number;
  type: 'warmup' | 'exercise' | 'rest' | 'cool-down';
};

export const programs = [
  {
    id: 'foundational-strength',
    title: 'Foundational Strength',
    description: 'A 12-week program to build a solid base of strength across your entire body.',
    category: 'Strength',
    image: PlaceHolderImages.find(img => img.id === 'program-strength'),
  },
  {
    id: 'cardio-crusher',
    title: 'Cardio Crusher',
    description: 'Improve your endurance and cardiovascular health with this 8-week running and HIIT plan.',
    category: 'Cardio',
    image: PlaceHolderImages.find(img => img.id === 'program-cardio'),
  },
  {
    id: 'mindful-mobility',
    title: 'Mindful Mobility',
    description: 'Increase your flexibility, reduce stress, and improve joint health with daily yoga and stretching.',
    category: 'Flexibility',
    image: PlaceHolderImages.find(img => img.id === 'program-flexibility'),
  },
  {
    id: 'sparring-session',
    title: 'Sparring Session',
    description: 'Hone your skills with a simulated fight. Focus on technique, timing, and footwork.',
    category: 'Combat',
    image: PlaceHolderImages.find(img => img.id === 'program-sparring'),
  },
];

export const workoutPlans: Record<string, Exercise[]> = {
  'foundational-strength': [
    { name: 'Jumping Jacks', duration: 60, type: 'warmup' },
    { name: 'Rest', duration: 30, type: 'rest' },
    { name: 'Squats', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Push-ups', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Plank', duration: 60, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Dumbbell Rows', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Overhead Press', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 60, type: 'cool-down' },
    { name: 'Stretching', duration: 120, type: 'cool-down' },
  ],
  'cardio-crusher': [
    { name: 'Light Jog', duration: 120, type: 'warmup' },
    { name: 'Rest', duration: 30, type: 'rest' },
    { name: 'High Knees', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Burpees', duration: 60, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Mountain Climbers', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Jump Rope', duration: 120, type: 'exercise' },
    { name: 'Rest', duration: 60, type: 'cool-down' },
    { name: 'Cool Down Stretch', duration: 120, type: 'cool-down' },
  ],
  'mindful-mobility': [
    { name: 'Cat-Cow Stretch', duration: 60, type: 'warmup' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Downward Dog', duration: 60, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Warrior II', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Triangle Pose', duration: 45, type: 'exercise' },
    { name: 'Rest', duration: 20, type: 'rest' },
    { name: 'Pigeon Pose', duration: 60, type: 'exercise' },
    { name: 'Rest', duration: 30, type: 'cool-down' },
    { name: 'Savasana', duration: 180, type: 'cool-down' },
  ],
  'sparring-session': [
    { name: 'Shadow Boxing', duration: 180, type: 'warmup' },
    { name: 'Rest', duration: 60, type: 'rest' },
    { name: 'Round 1', duration: 180, type: 'exercise' },
    { name: 'Rest', duration: 60, type: 'rest' },
    { name: 'Round 2', duration: 180, type: 'exercise' },
    { name: 'Rest', duration: 60, type: 'rest' },
    { name: 'Round 3', duration: 180, type: 'exercise' },
    { name: 'Light Stretching', duration: 120, type: 'cool-down' },
  ],
};
