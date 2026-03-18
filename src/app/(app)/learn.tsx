import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Link, Redirect } from "expo-router";

import { AppBackground } from "@/components/app-background";
import { GradientCard } from "@/components/gradient-card";
import { colors } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";

const lessons = [
  {
    title: "Router por carpetas",
    body: "La app divide autenticacion y zona privada con grupos `(auth)` y `(app)`. El archivo `src/app/index.tsx` decide a donde redirigir segun la sesion local.",
    colors: ["#1E3A8A", "#0F172A"] as const,
  },
  {
    title: "Auth local explicativa",
    body: "El provider de auth guarda usuarios y sesion en AsyncStorage. Asi puedes estudiar registro, login y auto-login sin depender de un backend real.",
    colors: ["#166534", "#0F172A"] as const,
  },
  {
    title: "Todos persistidos por usuario",
    body: "Cada usuario guarda sus tareas con una clave propia. Esto muestra una forma sencilla de separar datos locales por sesion.",
    colors: ["#9A3412", "#0F172A"] as const,
  },
  {
    title: "Feedback visual",
    body: "El sistema de toast usa colores semanticos: verde exito, naranja advertencia, rojo error y azul informacion. Es una capa pequena pero muy util para UX.",
    colors: ["#7F1D1D", "#0F172A"] as const,
  },
];

export default function LearnScreen() {
  const { session } = useAuth();

  if (!session) {
    return <Redirect href="/(auth)" />;
  }

  return (
    <AppBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Aprende</Text>
          <Text style={styles.title}>Una guia rapida del proyecto</Text>
          <Text style={styles.subtitle}>
            Esta ruta existe para que puedas relacionar la interfaz con la arquitectura real del codigo.
          </Text>
          <Link href="/(app)" style={styles.backLink}>
            Volver al tablero
          </Link>
        </View>

        {lessons.map((lesson) => (
          <GradientCard key={lesson.title} colors={lesson.colors} style={styles.lessonCard}>
            <Text style={styles.lessonTitle}>{lesson.title}</Text>
            <Text style={styles.lessonBody}>{lesson.body}</Text>
          </GradientCard>
        ))}

        <View style={styles.notes}>
          <Text style={styles.notesTitle}>Pistas para estudiar mejor</Text>
          <Text style={styles.notesBody}>
            Empieza por `auth-context`, luego `todos-context`, y al final mira `src/app/(app)/index.tsx` para ver como el estado se convierte en experiencia de usuario.
          </Text>
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 64,
    paddingBottom: 34,
    gap: 18,
  },
  header: {
    gap: 10,
  },
  eyebrow: {
    color: colors.orange,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
    fontSize: 12,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  backLink: {
    color: colors.blue,
    fontSize: 15,
    fontWeight: "800",
  },
  lessonCard: {
    gap: 10,
  },
  lessonTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "900",
  },
  lessonBody: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 14,
    lineHeight: 22,
  },
  notes: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 18,
    gap: 8,
  },
  notesTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "900",
  },
  notesBody: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
});
