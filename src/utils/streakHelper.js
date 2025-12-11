export const calculateStreak = (lastKissDate) => {
  if (!lastKissDate) return 0;

  const lastKiss = new Date(lastKissDate);
  const today = new Date();

  // Normalize to start of day
  const lastKissDay = new Date(
    lastKiss.getFullYear(),
    lastKiss.getMonth(),
    lastKiss.getDate()
  );
  const todayDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const diffTime = Math.abs(todayDay - lastKissDay);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  return diffDays === 0 ? 1 : 1; // Always show at least 1 for today
};

export const formatStreakMessage = (streakDays) => {
  if (streakDays === 0) return "Start your streak today!";
  if (streakDays === 1) return "🔥 1 day streak! Keep going!";
  if (streakDays === 7) return "🎉 One week streak! Amazing!";
  if (streakDays === 30) return "🏆 One month streak! Incredible!";
  if (streakDays === 100) return "💯 100 days! You are unstoppable!";
  return `🔥 ${streakDays} consecutive days!`;
};
