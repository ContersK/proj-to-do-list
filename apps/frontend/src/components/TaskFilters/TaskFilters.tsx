import React from 'react';

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  color: 'blue' | 'yellow' | 'gray';
}

const FilterButton: React.FC<FilterButtonProps> = ({
  label,
  isActive,
  onClick,
  color,
}) => {
  const colorMap = {
    blue: {
      active: 'bg-blue-500 text-white',
      inactive: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    },
    yellow: {
      active: 'bg-yellow-500 text-white',
      inactive: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    },
    gray: {
      active: 'bg-green-500 text-white',
      inactive: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    },
  };

  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-lg font-medium transition-colors ${
        isActive ? colorMap[color].active : colorMap[color].inactive
      }`}
    >
      {label}
    </button>
  );
};

interface TaskFiltersProps {
  filter: 'all' | 'pending' | 'completed';
  onFilterChange: (filter: 'all' | 'pending' | 'completed') => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  filter,
  onFilterChange,
}) => {
  return (
    <div className="mb-6 flex gap-3">
      <FilterButton
        label="Todas"
        isActive={filter === 'all'}
        onClick={() => onFilterChange('all')}
        color="blue"
      />
      <FilterButton
        label="Pendentes"
        isActive={filter === 'pending'}
        onClick={() => onFilterChange('pending')}
        color="yellow"
      />
      <FilterButton
        label="Concluídas"
        isActive={filter === 'completed'}
        onClick={() => onFilterChange('completed')}
        color="gray"
      />
    </div>
  );
};
