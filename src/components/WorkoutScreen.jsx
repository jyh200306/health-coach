import React, { useEffect, useRef, useState } from 'react';

const EXERCISES = [
  {
    id: 'squat',
    name: '의자 스쿼트',
    icon: '🪑',
    reps: 10,
    guide: '의자 앞에 서서, 천천히 앉았다 일어나세요. 무릎이 발끝을 넘지 않게 주의하세요.',
  },
  {
    id: 'pushup',
    name: '벽 푸시업',
    icon: '🧱',
    reps: 10,
    guide: '벽에 손을 짚고 팔을 굽혔다 펴세요. 몸은 일직선으로 유지하세요.',
  },
  {
    id: 'calf',
    name: '발뒤꿈치 들기',
    icon: '🦵',
    reps: 15,
    guide: '벽이나 의자를 잡고, 발뒤꿈치를 천천히 올렸다 내리세요.',
  },
];

async function fetchCoachMessage(exerciseName, type) {
  const apiKey = process.env.REACT_APP_ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === 'your_api_key_here') {
    if (type === 'guide') {
      return EXERCISES.find(e => e.name === exerciseName)?.guide || '자세를 바르게 유지하세요.';
    }
    return `${exerciseName} 정말 잘 하셨어요! 꾸준히 하면 건강해져요 💪`;
  }

  const prompt =
    type === 'guide'
      ? `${exerciseName} 운동 자세 가이드를 2문장으로 알려주세요.`
      : `${exerciseName} 운동을 완료했습니다. 짧은 격려 메시지를 1~2문장으로 해주세요.`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 150,
        system: '너는 친절하고 따뜻한 노인 헬스 코치야. 쉬운 말로 짧게 격려하고 자세를 안내해줘. 존댓말 사용.',
        messages: [{ role: 'user', content: prompt }],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || '잘 하고 계세요!';
  } catch {
    return type === 'guide'
      ? EXERCISES.find(e => e.name === exerciseName)?.guide || '자세를 바르게 유지하세요.'
      : `${exerciseName} 완료! 정말 잘 하셨어요 💪`;
  }
}

export default function WorkoutScreen({ onComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [remaining, setRemaining] = useState(EXERCISES[0].reps);
  const [coachMsg, setCoachMsg] = useState('');
  const [loadingMsg, setLoadingMsg] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const exercise = EXERCISES[currentIdx];

  // Start camera
  useEffect(() => {
    let active = true;
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        streamRef.current = stream;
        if (videoRef.current && active) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setCameraError('카메라 권한을 허용해 주세요. 브라우저 주소창 옆 자물쇠 아이콘을 눌러 카메라를 허용하세요.');
      }
    }
    startCamera();
    return () => {
      active = false;
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, []);

  // Load coach message on exercise change
  useEffect(() => {
    setLoadingMsg(true);
    setCoachMsg('');
    setRemaining(exercise.reps);
    fetchCoachMessage(exercise.name, 'guide').then(msg => {
      setCoachMsg(msg);
      setLoadingMsg(false);
    });
  }, [currentIdx, exercise.name, exercise.reps]);

  const handlePrev = () => {
    if (currentIdx > 0) setCurrentIdx(i => i - 1);
  };

  const handleNext = () => {
    if (currentIdx < EXERCISES.length - 1) setCurrentIdx(i => i + 1);
  };

  const handleCountDown = () => {
    setRemaining(r => Math.max(0, r - 1));
  };

  const handleFinish = async () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    const msg = await fetchCoachMessage(exercise.name, 'complete');
    onComplete({ totalExercises: EXERCISES.length, encouragement: msg });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900">
      {/* Camera */}
      <div className="relative w-full" style={{ height: '60vh' }}>
        {cameraError ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-800 p-6 text-center">
            <div>
              <span className="text-5xl block mb-4">📷</span>
              <p className="text-white text-lg leading-relaxed">{cameraError}</p>
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        )}
        {/* Back button overlay */}
        <button
          onClick={() => {
            streamRef.current?.getTracks().forEach(t => t.stop());
            onComplete(null);
          }}
          className="absolute top-4 left-4 bg-black bg-opacity-40 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl"
        >
          ←
        </button>
        {/* Exercise name overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-5">
          <p className="text-white text-2xl font-bold">
            {exercise.icon} {exercise.name}
          </p>
        </div>
      </div>

      {/* Info Panel */}
      <div className="flex-1 bg-white rounded-t-3xl -mt-4 relative z-10 p-5 flex flex-col gap-4 pb-8">
        {/* Reps */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-base">남은 횟수</p>
            <p className="text-[#1B6AE4] text-4xl font-bold">{remaining}<span className="text-xl font-normal text-gray-400"> 회</span></p>
          </div>
          <button
            onClick={handleCountDown}
            disabled={remaining === 0}
            className="bg-[#1B6AE4] text-white text-lg font-bold px-6 py-4 rounded-2xl active:scale-95 transition-transform disabled:opacity-40 min-h-[60px]"
          >
            1회 완료
          </button>
        </div>

        {/* AI Coach Message */}
        <div className="bg-[#EBF2FD] rounded-2xl p-4">
          <p className="text-[#1B6AE4] font-bold text-base mb-1">🤖 AI 코치</p>
          {loadingMsg ? (
            <p className="text-gray-400 text-base animate-pulse">코치 메시지 불러오는 중...</p>
          ) : (
            <p className="text-gray-700 text-base leading-relaxed">{coachMsg}</p>
          )}
        </div>

        {/* Prev / Next */}
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="flex-1 border-2 border-gray-200 text-gray-600 text-lg font-semibold rounded-2xl py-4 min-h-[60px] disabled:opacity-30 active:scale-95 transition-transform"
          >
            ← 이전
          </button>
          <button
            onClick={handleNext}
            disabled={currentIdx === EXERCISES.length - 1}
            className="flex-1 border-2 border-gray-200 text-gray-600 text-lg font-semibold rounded-2xl py-4 min-h-[60px] disabled:opacity-30 active:scale-95 transition-transform"
          >
            다음 →
          </button>
        </div>

        {/* Complete */}
        <button
          onClick={handleFinish}
          className="w-full bg-[#1B6AE4] text-white text-xl font-bold rounded-2xl py-5 min-h-[64px] shadow-lg active:scale-95 transition-transform"
        >
          ✅ 운동 완료
        </button>

        {/* Exercise dots */}
        <div className="flex justify-center gap-2 mt-1">
          {EXERCISES.map((_, i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === currentIdx ? 'bg-[#1B6AE4] w-6' : i < currentIdx ? 'bg-[#1B6AE4] opacity-40' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
