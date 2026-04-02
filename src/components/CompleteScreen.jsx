import React, { useEffect, useState } from 'react';

export default function CompleteScreen({ totalExercises, startTime, encouragement, onHome }) {
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    if (startTime) {
      const mins = Math.round((Date.now() - startTime) / 60000);
      setElapsed(mins < 1 ? '1분 미만' : `약 ${mins}분`);
    }
  }, [startTime]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 items-center justify-center px-5 pb-10">
      {/* Trophy */}
      <div className="text-8xl mb-6 animate-bounce">🏆</div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">운동 완료!</h1>
      <p className="text-gray-500 text-lg text-center mb-8">오늘도 정말 잘 하셨어요!</p>

      {/* Summary Card */}
      <div className="w-full bg-white rounded-3xl shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">오늘의 운동 요약</h2>
        <div className="flex justify-around">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#1B6AE4]">{totalExercises}</p>
            <p className="text-gray-500 text-base mt-1">완료한 운동</p>
          </div>
          <div className="w-px bg-gray-100" />
          <div className="text-center">
            <p className="text-4xl font-bold text-[#1B6AE4]">{elapsed || '-'}</p>
            <p className="text-gray-500 text-base mt-1">운동 시간</p>
          </div>
        </div>
      </div>

      {/* AI Encouragement */}
      {encouragement && (
        <div className="w-full bg-[#EBF2FD] rounded-2xl p-5 mb-8">
          <p className="text-[#1B6AE4] font-bold text-base mb-2">🤖 AI 코치 메시지</p>
          <p className="text-gray-700 text-lg leading-relaxed">{encouragement}</p>
        </div>
      )}

      {/* Home Button */}
      <button
        onClick={onHome}
        className="w-full bg-[#1B6AE4] text-white text-xl font-bold rounded-2xl py-5 shadow-lg active:scale-95 transition-transform min-h-[64px]"
      >
        🏠 홈으로 돌아가기
      </button>
    </div>
  );
}
