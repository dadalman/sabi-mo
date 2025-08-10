import { Theme } from "../types";

export const lightTheme: Theme = {
  id: "light",
  name: "Light",
  primary: "#6366F1",
  secondary: "#8B5CF6",
  background: "#FFFFFF",
  surface: "#F8FAFC",
  text: "#1E293B",
  textSecondary: "#64748B",
  accent: "#F59E0B",
  error: "#EF4444",
  success: "#10B981",
  warning: "#F59E0B",
  border: "#E2E8F0",
};

export const darkTheme: Theme = {
  id: "dark",
  name: "Dark",
  primary: "#8B5CF6",
  secondary: "#A78BFA",
  background: "#0F172A",
  surface: "#1E293B",
  text: "#F1F5F9",
  textSecondary: "#94A3B8",
  accent: "#FBBF24",
  error: "#F87171",
  success: "#34D399",
  warning: "#FBBF24",
  border: "#334155",
};

export const defaultTheme = lightTheme;
