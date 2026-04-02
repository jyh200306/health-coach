import React, { useState } from 'react';
import './index.css';
import HomeScreen from './components/HomeScreen';
import WorkoutScreen from './components/WorkoutScreen';
import CompleteScreen from './components/CompleteScreen';
import BottomNav from './components/BottomNav';

const USER_NAME = '김순자';
const INITIAL_STREAK = 5;

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'workout' | 'complete'
  const [activeTab, setActiveTab] = useState('home');
  const [checked, setChecked] = useState([false, false, false]);
  const [completeData, setCompleteData] = useState(null);
  const [workoutStartTime, setWorkoutStartTime] = useState(null);

  const handleToggle = (idx) => {
    setChecked(prev => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleStartWorkout = () => {
    setWorkoutStartTime(Date.now());
    setScreen('workout');
  };

  const handleWorkoutComplete = (data) => {
    if (!data) {
      setScreen('home');
      return;
    }
    setChecked([true, true, true]);
    setCompleteData(data);
    setScreen('complete');
  };

  const handleGoHome = () => {
    setScreen('home');
    setActiveTab('home');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'home') setScreen('home');
    else if (tab === 'workout') handleStartWorkout();
  };

  return (
    <div className="max-w-[480px] mx-auto min-h-screen relative bg-gray-50">
      {screen === 'home' && (
        <HomeScreen
          userName={USER_NAME}
          streakDays={INITIAL_STREAK}
          checked={checked}
          onToggle={handleToggle}
          onStart={handleStartWorkout}
        />
      )}
      {screen === 'workout' && (
        <WorkoutScreen onComplete={handleWorkoutComplete} />
      )}
      {screen === 'complete' && completeData && (
        <CompleteScreen
          totalExercises={completeData.totalExercises}
          startTime={workoutStartTime}
          encouragement={completeData.encouragement}
          onHome={handleGoHome}
        />
      )}
      {screen !== 'workout' && (
        <BottomNav active={activeTab} onChange={handleTabChange} />
      )}
    </div>
  );
}
