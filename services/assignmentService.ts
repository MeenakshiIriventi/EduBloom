
import { Assignment, AssignmentStatus } from '../types';

export const mockAssignments: Assignment[] = [
  { 
    id: 'assign1', 
    title: 'Algebra Homework 1', 
    description: 'Complete exercises 1-10 on page 50 of the textbook.', 
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // Due in 3 days
    status: AssignmentStatus.Ongoing,
    subject: 'Mathematics' 
  },
  { 
    id: 'assign2', 
    title: 'Biology Lab Report', 
    description: 'Write a report on the photosynthesis experiment.', 
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // Due in 7 days
    status: AssignmentStatus.Ongoing,
    subject: 'Biology'
  },
  { 
    id: 'assign3', 
    title: 'History Essay: Ancient Rome', 
    description: 'A 500-word essay on the fall of the Roman Empire.', 
    dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // Due 2 days ago
    status: AssignmentStatus.Missed,
    subject: 'History'
  },
   { 
    id: 'assign4', 
    title: 'Poetry Analysis', 
    description: 'Analyze "The Raven" by Edgar Allan Poe.', 
    dueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // Due 5 days ago
    status: AssignmentStatus.Done,
    subject: 'Literature',
    grade: 85,
    feedback: 'Good analysis, but could explore themes more deeply.',
    completedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
];
// Functions to add/update assignments would go here in a real app
