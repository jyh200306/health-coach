import React from 'react';

const EXERCISES = [
  {
    id: 'squat',
    name: '의자 스쿼트',
    desc: '허벅지 강화',
    icon: '🪑',
    reps: 10,
  },
  {
    id: 'pushup',
    name: '벽 푸시업',
    desc: '상체 근력 향상',
    icon: '🧱',
    reps: 10,
  },
  {
    id: 'calf',
    name: '발뒤꿈치 들기',
    desc: '균형감각·종아리',
    icon: '🦵',
    reps: 15,
  },
];

export default function HomeScreen({ userName, streakDays, checked, onToggle, onStart }) {
  const completedCount = checked.filter(Boolean).length;
  const progress = Math.round((completedCount / EXERCISES.length) * 100);

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-gray-50">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-5 shadow-sm">
        <p className="text-gray-500 text-base">안녕하세요 👋</p>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">{userName}님, 오늘도 화이팅!</h1>
      </div>

      {/* Streak Banner */}
      <div className="mx-4 mt-4 bg-[#1B6AE4] rounded-2xl p-5 flex items-center gap-4 shadow-md">
        <span className="text-4xl">🔥</span>
        <div>
          <p className="text-white text-lg font-bold">{streakDays}일 연속 운동 중!</p>
          <p className="text-blue-100 text-base mt-0.5">꾸준함이 건강의 비결이에요</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mx-4 mt-5 bg-white rounded-2xl p-5 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="text-gray-700 font-semibold text-base">오늘의 진행률</span>
          <span className="text-[#1B6AE4] font-bold text-lg">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-[#1B6AE4] h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Exercise Cards */}
      <div className="mx-4 mt-4 flex flex-col gap-3">
        <h2 className="text-xl font-bold text-gray-800 mb-1">오늘의 운동 루틴</h2>
        {EXERCISES.map((ex, idx) => (
          <div
            key={ex.id}
            className={`bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 border-2 transition-all ${
              checked[idx] ? 'border-[#1B6AE4] bg-[#EBF2FD]' : 'border-transparent'
            }`}
          >
            <span className="text-4xl">{ex.icon}</span>
            <div className="flex-1">
              <p className="font-bold text-gray-900 text-lg">{ex.name}</p>
              <p className="text-gray-500 text-base">{ex.desc} · {ex.reps}회</p>
            </div>
            <button
              onClick={() => onToggle(idx)}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                checked[idx]
                  ? 'bg-[#1B6AE4] border-[#1B6AE4] text-white'
                  : 'border-gray-300 text-transparent'
              }`}
            >
              ✓
            </button>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mx-4 mt-6">
        <button
          onClick={onStart}
          className="w-full bg-[#1B6AE4] text-white text-xl font-bold rounded-2xl py-5 shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <span>📷</span> 카메라로 운동 시작하기
        </button>
      </div>
    </div>
  );
}
