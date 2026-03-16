'use client';

import { FOOD_GROUP_LABELS } from '@/lib/constants';

interface GroupFilterTabsProps {
  value: string;
  onChange: (value: string) => void;
}

const ALL_TAB = 'all';

export function GroupFilterTabs({ value, onChange }: GroupFilterTabsProps) {
  const tabs = [
    { key: ALL_TAB, label: 'Todos' },
    ...Object.entries(FOOD_GROUP_LABELS).map(([key, label]) => ({ key, label })),
  ];

  return (
    <div className="flex flex-wrap gap-1.5">
      {tabs.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
            value === key
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-muted-foreground/10'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
