'use client';

import React from 'react';
import { Filter } from 'lucide-react';

interface FilterBarProps {
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

const statuses = [
  { value: '', label: 'All Tasks' },
  { value: 'pending', label: 'Pending' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedStatus,
  onStatusChange,
}) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-dark-600">
        <Filter className="w-4 h-4" />
        <span className="text-sm font-medium">Filter:</span>
      </div>
      <div className="flex gap-2">
        {statuses.map((status) => (
          <button
            key={status.value}
            onClick={() => onStatusChange(status.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedStatus === status.value
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-white text-dark-700 hover:bg-dark-50 border border-dark-200'
            }`}
          >
            {status.label}
          </button>
        ))}
      </div>
    </div>
  );
};
