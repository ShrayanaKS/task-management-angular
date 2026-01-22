export interface Task {
  id: number;
  title: string;
  completed: boolean;
  category: 'Work' | 'Study' | 'Personal';
  priority: 'Low' | 'Medium' | 'High';
}
