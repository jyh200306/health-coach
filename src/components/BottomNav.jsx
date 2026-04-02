import React from 'react';

const tabs = [
  { id: 'home', label: '홈', icon: '🏠' },
  { id: 'workout', label: '운동', icon: '💪' },
  { id: 'record', label: '기록', icon: '📊' },
  { id: 'profile', label: '내정보', icon: '👤' },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around z-50 max-w-[480px] mx-auto">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex flex-col items-center justify-center py-3 flex-1 min-h-[60px] text-sm font-medium transition-colors ${
            active === tab.id ? 'text-[#1B6AE4]' : 'text-gray-400'
          }`}
        >
          <span className="text-2xl mb-0.5">{tab.icon}</span>
          <span className="text-[13px]">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
