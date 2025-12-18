export interface User {
  id: string;
  email: string;
  username: string;
  role: 'admin' | 'user';
  level: number;
  xp: number;
  completedSkills: string[];
  currentPath: string[];
  joinedDate: string;
  avatar?: string;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  theme: 'combat' | 'horror' | 'zombie';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  xpReward: number;
  totalLevels: number;
  estimatedTime: string;
  gameType: string;
}

export interface GameSession {
  id: string;
  skillId: string;
  userId: string;
  score: number;
  completed: boolean;
  startTime: string;
  endTime?: string;
  level: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}