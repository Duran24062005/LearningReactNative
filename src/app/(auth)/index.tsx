import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Redirect } from "expo-router";

import { ActionButton } from "@/components/action-button";
import { AppBackground } from "@/components/app-background";
import { GradientCard } from "@/components/gradient-card";
import { TextField } from "@/components/text-field";
import { colors } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/context/toast-context";

export default function AuthScreen() {
  const { session, signIn, signUp } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setPassword("");
  }, [mode]);

  if (session) {
    return <Redirect href="/(app)" />;
  }

  async function handleSubmit() {
    setIsSubmitting(true);

    const result =
      mode === "register"
        ? await signUp({ name, email, password })
        : await signIn({ email, password });

    showToast(
      result.ok ? "success" : "error",
      result.ok ? "Todo listo" : "Necesitamos ajustar algo",
      result.message
    );
    setIsSubmitting(false);
  }

  return (
    <AppBackground>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: "padding", default: undefined })}
        style={styles.flex}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.hero}>
            <Text style={styles.eyebrow}>ToDo Flow</Text>
            <Text style={styles.title}>Aprende auth local y router con una app util de verdad.</Text>
            <Text style={styles.description}>
              Registro y login sin backend, sesion recordada en local y una interfaz pensada para estudiar el proyecto.
            </Text>
          </View>

          <GradientCard colors={["#0F172A", "#1D4ED8", "#1E293B"]} style={styles.card}>
            <View style={styles.switchRow}>
              <Pressable
                onPress={() => setMode("register")}
                style={StyleSheet.flatten([styles.switchPill, mode === "register" && styles.switchActive])}
              >
                <Text style={styles.switchLabel}>Crear cuenta</Text>
              </Pressable>
              <Pressable
                onPress={() => setMode("login")}
                style={StyleSheet.flatten([styles.switchPill, mode === "login" && styles.switchActive])}
              >
                <Text style={styles.switchLabel}>Iniciar sesion</Text>
              </Pressable>
            </View>

            <View style={styles.form}>
              {mode === "register" ? (
                <TextField
                  label="Nombre"
                  value={name}
                  onChangeText={setName}
                  placeholder="Alexi, Maria, Dev..."
                  autoCapitalize="words"
                />
              ) : null}

              <TextField
                label="Correo"
                value={email}
                onChangeText={setEmail}
                placeholder="tu@email.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextField
                label="Clave local"
                value={password}
                onChangeText={setPassword}
                placeholder="Minimo 4 caracteres"
                secureTextEntry
              />

              <ActionButton
                label={isSubmitting ? "Procesando..." : mode === "register" ? "Crear y entrar" : "Entrar"}
                onPress={handleSubmit}
                tone={mode === "register" ? "green" : "blue"}
                disabled={isSubmitting}
              />
            </View>
          </GradientCard>

          <View style={styles.tipBox}>
            <Text style={styles.tipTitle}>Como funciona este login</Text>
            <Text style={styles.tipCopy}>
              Los usuarios se guardan en el dispositivo y la ultima sesion queda activa para hacer auto-login al abrir la app.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 32,
    gap: 20,
  },
  hero: {
    gap: 10,
  },
  eyebrow: {
    color: colors.orange,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: colors.text,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: "900",
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    gap: 18,
  },
  switchRow: {
    flexDirection: "row",
    gap: 10,
  },
  switchPill: {
    flex: 1,
    minHeight: 48,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  switchActive: {
    backgroundColor: "rgba(255,255,255,0.18)",
  },
  switchLabel: {
    color: colors.white,
    fontWeight: "800",
  },
  form: {
    gap: 14,
  },
  tipBox: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 16,
    gap: 8,
  },
  tipTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
  },
  tipCopy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
