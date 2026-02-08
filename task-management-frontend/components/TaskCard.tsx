'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Task } from '@/types';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

const statusConfig = {
  pending: {
    icon: Circle,
    color: 'text-dark-400',
    bg: 'bg-dark-100',
    label: 'Pending',
  },
  'in-progress': {
    icon: Clock,
    color: 'text-primary-600',
    bg: 'bg-primary-50',
    label: 'In Progress',
  },
  completed: {
    icon: CheckCircle2,
    color: 'text-green-600',
    bg: 'bg-green-50',
    label: 'Completed',
  },
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  const status = statusConfig[task.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-dark-100"
    >
      {/* Status Bar */}
      <div className={`h-1.5 ${status.bg}`} />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-dark-900 mb-1 line-clamp-2">
              {task.title}
            </h3>
            <button
              onClick={() => onToggleStatus(task.id)}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${status.bg} ${status.color} hover:opacity-80 transition-opacity`}
            >
              <StatusIcon className="w-4 h-4" />
              {status.label}
            </button>
          </div>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-dark-600 text-sm mb-4 line-clamp-3">
            {task.description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-dark-100">
          <div className="text-xs text-dark-400">
            {format(new Date(task.createdAt), 'MMM d, yyyy')}
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(task)}
              className="p-2 hover:bg-primary-50 text-primary-600 rounded-lg transition-colors"
              title="Edit task"
            >
              <Pencil className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(task.id)}
              className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
              title="Delete task"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
