import { TodoPriority, ToastVariant } from "@/types/app";

export const colors = {
  background: "#050505",
  surface: "#111111",
  surfaceSoft: "#181818",
  border: "#242424",
  text: "#F5F7FA",
  muted: "#9AA4B2",
  red: "#FF4D4F",
  blue: "#3B82F6",
  green: "#22C55E",
  orange: "#FB923C",
  white: "#FFFFFF",
};

export const priorityCopy: Record<TodoPriority, { label: string; colors: [string, string] }> = {
  focus: { label: "Focus", colors: ["#2563EB", "#60A5FA"] },
  urgent: { label: "Urgent", colors: ["#DC2626", "#FB7185"] },
  progress: { label: "Progress", colors: ["#16A34A", "#4ADE80"] },
  creative: { label: "Creative", colors: ["#EA580C", "#FDBA74"] },
};

export const toastColors: Record<ToastVariant, { background: string; accent: string }> = {
  success: { background: "#052E16", accent: colors.green },
  warning: { background: "#431407", accent: colors.orange },
  error: { background: "#450A0A", accent: colors.red },
  info: { background: "#172554", accent: colors.blue },
};
