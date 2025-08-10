export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export const formatScore = (score: number): string => {
  return score.toLocaleString();
};

export const formatDifficulty = (difficulty: string): string => {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
};

export const formatCategory = (category: string): string => {
  return category.replace(/([A-Z])/g, " $1").trim();
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

export const formatExperience = (exp: number): string => {
  if (exp >= 1000000) {
    return (exp / 1000000).toFixed(1) + "M";
  } else if (exp >= 1000) {
    return (exp / 1000).toFixed(1) + "K";
  }
  return exp.toString();
};
