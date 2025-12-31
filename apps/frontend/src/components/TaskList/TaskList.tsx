import React from 'react';
import { TaskItem } from '../Tasks/TaskItems';
import { EmptyState } from '../EmptyState/EmptyState';
import type { Task, UpdateTaskData } from '../../Types/Task';

interface TaskListProps {
  tasks: Task[];
  onUpdate: (id: string, data: UpdateTaskData) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onUpdate,
  onDelete,
  onToggle,
}) => {
  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};
