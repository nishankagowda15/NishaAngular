export interface Task {
  TaskName: string;
  isCompleted: boolean;
  isEditable: boolean;
  priority: string;
  dueDate: Date | null;
}
