export enum FitnessLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
}

export enum Goal {
  WeightLoss = 'Weight Loss',
  MuscleGain = 'Muscle Gain',
  Endurance = 'Endurance',
  Flexibility = 'Flexibility',
  Strength = 'Strength',
}

export enum Equipment {
  None = 'Bodyweight Only',
  Dumbbells = 'Dumbbells Only',
  FullGym = 'Full Gym',
  HomeGym = 'Basic Home Gym',
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  notes: string;
  muscleGroup: string;
}

export interface WorkoutPlan {
  title: string;
  description: string;
  durationMinutes: number;
  difficulty: string;
  exercises: Exercise[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface WorkoutFormData {
  level: FitnessLevel;
  goal: Goal;
  equipment: Equipment;
  duration: number; // in minutes
}