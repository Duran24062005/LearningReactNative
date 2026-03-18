import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { ToastBanner } from "@/components/toast-banner";
import { AuthProvider } from "@/context/auth-context";
import { ToastProvider } from "@/context/toast-context";
import { TodosProvider } from "@/context/todos-context";

export default function RootLayout() {
  return (
    <ToastProvider>
      <AuthProvider>
        <TodosProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
          <ToastBanner />
        </TodosProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
