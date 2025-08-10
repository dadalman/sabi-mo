export const calculateScore = (
  correctAnswers: number,
  totalQuestions: number,
  timeBonus: number,
  difficultyMultiplier: number
): number => {
  const baseScore = correctAnswers * 100;
  const accuracyBonus = (correctAnswers / totalQuestions) * 500;
  const finalScore = Math.round(
    (baseScore + accuracyBonus + timeBonus) * difficultyMultiplier
  );
  return Math.max(0, finalScore);
};

export const calculateTimeBonus = (
  timeRemaining: number,
  totalTime: number
): number => {
  const timeRatio = timeRemaining / totalTime;
  return Math.round(timeRatio * 200);
};

export const getDifficultyMultiplier = (difficulty: string): number => {
  switch (difficulty) {
    case "easy":
      return 1.0;
    case "medium":
      return 1.5;
    case "hard":
      return 2.0;
    default:
      return 1.0;
  }
};

export const calculateExperience = (
  score: number,
  correctAnswers: number
): number => {
  const baseExp = correctAnswers * 10;
  const scoreBonus = Math.floor(score / 100);
  return baseExp + scoreBonus;
};

export const calculateLevel = (experience: number): number => {
  return Math.floor(experience / 100) + 1;
};

export const getExperienceForNextLevel = (currentLevel: number): number => {
  return currentLevel * 100;
};
