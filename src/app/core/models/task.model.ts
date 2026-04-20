export type TaskCategory = 'personal' | 'trabajo' | 'estudio' | 'salud' | 'otro';

export interface TaskCategoryOption {
  value: TaskCategory;
  label: string;
  icon: string;
  color: string;
}

export const TASK_CATEGORIES: TaskCategoryOption[] = [
  { value: 'personal', label: 'Personal', icon: 'person', color: '#7c3aed' },
  { value: 'trabajo',  label: 'Trabajo',  icon: 'work',   color: '#2563eb' },
  { value: 'estudio',  label: 'Estudio',  icon: 'school', color: '#0891b2' },
  { value: 'salud',    label: 'Salud',    icon: 'favorite', color: '#dc2626' },
  { value: 'otro',     label: 'Otro',     icon: 'label',  color: '#64748b' },
];

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  completed: boolean;
  category: TaskCategory;
  createdAt: Date;
}

export interface CreateTaskDto {
  userId: string;
  title: string;
  description: string;
  category?: TaskCategory;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
  category?: TaskCategory;
}

export interface TaskFilter {
  search: string;
  status: 'all' | 'pending' | 'completed';
  category: TaskCategory | 'all';
}
