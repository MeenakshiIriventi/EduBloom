
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'student' | 'teacher';
}

export enum PlantStage {
  Seedling = 'Seedling',
  Sprout = 'Sprout',
  SmallPlant = 'Small Plant',
  FloweringPlant = 'Flowering Plant',
  FruitingPlant = 'Fruiting Plant',
  RainbowFruitingPlant = 'Rainbow Fruiting Plant',
}

export interface Plant {
  stage: PlantStage;
  level: number; // Overall level
  waterLevel: number; // 0-100
  fertilizerLevel: number; // 0-100
  sunlightHours: number; // accumulated
  focusStreak: number; // days of high focus
  timelyAssignments: number; // count
  punctualAttendance: number; // count
  consistencyScore: number; // 0-100
}

export interface Quote {
  id: string;
  text: string;
  author: string;
}

export enum AssignmentStatus {
  Ongoing = 'Ongoing',
  Done = 'Done',
  Missed = 'Missed',
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
  subject: string;
  grade?: number;
  feedback?: string;
  submission?: string; // Content submitted by student
  completedDate?: string;
}

export interface ClassRecording {
  id: string;
  title:string;
  subject: string;
  date: string;
  url: string;
  duration: string;
}

export interface ChatMessage {
  id: string;
  userId: string; // 'STUDY_BOT' for bot messages
  username: string; // Bot name for bot messages
  text?: string;
  imageUrl?: string;
  timestamp: string;
  isBot?: boolean; // True if the message is from the Study Bot
}

export interface StudentMetric {
  date: string;
  studyHours: number;
  assignmentsCompleted: number;
  focusScore: number; // 0-100
}

// For Outlet context in App.tsx
export interface AppOutletContext {
  currentUser: User; // In protected routes, currentUser is guaranteed to exist.
  plant: Plant;
  dailyQuote: Quote | null;
  assignments: Assignment[];
  handleFertilizePlant: () => void;
  updateAssignmentStatus: (id: string, status: AssignmentStatus, grade?: number, feedback?: string) => void;
  setPlant: React.Dispatch<React.SetStateAction<Plant>>;
  isBotTyping?: boolean; // Optional: To indicate bot activity
}

export const STUDY_BOT_USER_ID = "STUDY_BOT";
export const STUDY_BOT_USERNAME = "Study Bot";