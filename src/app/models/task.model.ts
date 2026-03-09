export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  category: 'Work' | 'Study' | 'Personal';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
  createdAt: string;
}
