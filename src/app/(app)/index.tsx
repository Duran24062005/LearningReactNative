import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link, Redirect, useRouter } from "expo-router";

import { ActionButton } from "@/components/action-button";
import { AppBackground } from "@/components/app-background";
import { FilterTabs } from "@/components/filter-tabs";
import { GradientCard } from "@/components/gradient-card";
import { PriorityPicker } from "@/components/priority-picker";
import { ScreenLoader } from "@/components/screen-loader";
import { TextField } from "@/components/text-field";
import { colors, priorityCopy } from "@/constants/theme";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/context/toast-context";
import { useTodos } from "@/context/todos-context";
import { TodoItem, TodoPriority } from "@/types/app";

const defaultForm = {
  title: "",
  description: "",
  priority: "focus" as TodoPriority,
};

export default function TodoHomeScreen() {
  const router = useRouter();
  const { user, session, signOut } = useAuth();
  const { showToast } = useToast();
  const { todos, visibleTodos, filter, setFilter, createTodo, updateTodo, toggleTodo, deleteTodo, isLoading } =
    useTodos();
  const [draft, setDraft] = useState(defaultForm);
  const [editingTodo, setEditingTodo] = useState<TodoItem | null>(null);

  const metrics = useMemo(() => {
    const completed = todos.filter((item) => item.status === "done").length;
    const pending = todos.length - completed;
    const completion = todos.length ? Math.round((completed / todos.length) * 100) : 0;

    return { completed, pending, completion };
  }, [todos]);

  if (!session || !user) {
    return <Redirect href="/(auth)" />;
  }

  async function handleSave() {
    if (!draft.title.trim()) {
      showToast("warning", "Titulo requerido", "Escribe una tarea corta y clara antes de guardar.");
      return;
    }

    if (editingTodo) {
      await updateTodo(editingTodo.id, draft);
      showToast("info", "Tarea actualizada", "Los cambios quedaron guardados en el dispositivo.");
    } else {
      await createTodo(draft);
      showToast("success", "Tarea creada", "La nueva tarea ya forma parte de tu flujo local.");
    }

    setDraft(defaultForm);
    setEditingTodo(null);
  }

  function startEdit(todo: TodoItem) {
    setEditingTodo(todo);
    setDraft({
      title: todo.title,
      description: todo.description ?? "",
      priority: todo.priority,
    });
  }

  function cancelEdit() {
    setEditingTodo(null);
    setDraft(defaultForm);
  }

  async function handleToggle(todo: TodoItem) {
    await toggleTodo(todo.id);
    showToast(
      todo.status === "done" ? "warning" : "success",
      todo.status === "done" ? "Tarea reabierta" : "Tarea completada",
      todo.status === "done"
        ? "Volvio a pendientes para seguir trabajando."
        : "Buen trabajo. Ahora forma parte de tus completadas."
    );
  }

  async function handleDelete(todo: TodoItem) {
    await deleteTodo(todo.id);
    if (editingTodo?.id === todo.id) {
      cancelEdit();
    }
    showToast("error", "Tarea eliminada", "La quitamos del almacenamiento local.");
  }

  async function handleSignOut() {
    await signOut();
    showToast("warning", "Sesion cerrada", "Tu cuenta sigue guardada localmente, pero saliste de la app.");
    router.replace("/(auth)");
  }

  return (
    <AppBackground>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <Text style={styles.eyebrow}>Dashboard</Text>
            <Text style={styles.title}>Hola, {user.name}</Text>
            <Text style={styles.subtitle}>
              Gestiona tus tareas con persistencia local, filtros y rutas explicativas.
            </Text>
          </View>

          <View style={styles.headerActions}>
            <Link href="/(app)/learn" asChild>
              <Pressable style={StyleSheet.flatten([styles.navPill, { borderColor: colors.blue }])}>
                <Text style={styles.navText}>Aprende</Text>
              </Pressable>
            </Link>
            <Pressable
              style={StyleSheet.flatten([styles.navPill, { borderColor: colors.red }])}
              onPress={handleSignOut}
            >
              <Text style={styles.navText}>Salir</Text>
            </Pressable>
          </View>
        </View>

        <GradientCard colors={["#0B1220", "#0F3D85", "#07111F"]}>
          <Text style={styles.cardLabel}>Progreso actual</Text>
          <Text style={styles.bigMetric}>{metrics.completion}%</Text>
          <Text style={styles.metricCopy}>
            {metrics.completed} listas, {metrics.pending} por impulsar.
          </Text>
          <View style={styles.metricBar}>
            <View
              style={StyleSheet.flatten([
                styles.metricFill,
                { width: `${Math.max(metrics.completion, 8)}%` },
              ])}
            />
          </View>
        </GradientCard>

        <View style={styles.metricsGrid}>
          <GradientCard colors={["#1F2937", "#14532D"]} style={styles.smallCard}>
            <Text style={styles.smallLabel}>Done</Text>
            <Text style={styles.smallValue}>{metrics.completed}</Text>
          </GradientCard>
          <GradientCard colors={["#1F2937", "#7C2D12"]} style={styles.smallCard}>
            <Text style={styles.smallLabel}>Pending</Text>
            <Text style={styles.smallValue}>{metrics.pending}</Text>
          </GradientCard>
        </View>

        <GradientCard colors={editingTodo ? ["#1C1917", "#9A3412"] : ["#111827", "#166534"]}>
          <Text style={styles.formTitle}>{editingTodo ? "Editar tarea" : "Nueva tarea"}</Text>
          <View style={styles.formStack}>
            <TextField
              label="Titulo"
              value={draft.title}
              onChangeText={(value) => setDraft((current) => ({ ...current, title: value }))}
              placeholder="Ej. Repasar expo-router"
            />
            <TextField
              label="Descripcion"
              value={draft.description}
              onChangeText={(value) => setDraft((current) => ({ ...current, description: value }))}
              placeholder="Que haras y por que importa..."
              multiline
            />
            <View style={styles.formMeta}>
              <Text style={styles.metaLabel}>Prioridad visual</Text>
              <PriorityPicker
                value={draft.priority}
                onChange={(value) => setDraft((current) => ({ ...current, priority: value }))}
              />
            </View>
            <View style={styles.buttonRow}>
              <ActionButton
                label={editingTodo ? "Actualizar" : "Guardar"}
                onPress={handleSave}
                tone={editingTodo ? "orange" : "green"}
                style={styles.buttonFlex}
              />
              <ActionButton
                label={editingTodo ? "Cancelar" : "Limpiar"}
                onPress={cancelEdit}
                tone="blue"
                style={styles.buttonFlex}
              />
            </View>
          </View>
        </GradientCard>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>Tus tareas</Text>
          <FilterTabs value={filter} onChange={setFilter} />
        </View>

        {isLoading ? (
          <GradientCard colors={["#0F172A", "#111827"]}>
            <ScreenLoader label="Cargando tareas locales..." />
          </GradientCard>
        ) : visibleTodos.length ? (
          <View style={styles.todoList}>
            {visibleTodos.map((todo) => {
              const palette = priorityCopy[todo.priority];

              return (
                <GradientCard key={todo.id} colors={[palette.colors[0], "#101010"]}>
                  <View style={styles.todoHeader}>
                    <View style={styles.todoTitleBlock}>
                      <Text style={styles.todoTitle}>{todo.title}</Text>
                      <Text style={styles.todoMeta}>
                        {palette.label} · {todo.status === "done" ? "Completed" : "In progress"}
                      </Text>
                    </View>
                    <Pressable
                      onPress={() => handleToggle(todo)}
                      style={StyleSheet.flatten([
                        styles.statusPill,
                        { backgroundColor: todo.status === "done" ? colors.green : colors.orange },
                      ])}
                    >
                      <Text style={styles.statusLabel}>{todo.status === "done" ? "Done" : "Pending"}</Text>
                    </Pressable>
                  </View>

                  {todo.description ? <Text style={styles.todoDescription}>{todo.description}</Text> : null}

                  <View style={styles.todoActions}>
                    <ActionButton
                      label={todo.status === "done" ? "Reabrir" : "Completar"}
                      onPress={() => handleToggle(todo)}
                      tone={todo.status === "done" ? "orange" : "green"}
                      style={styles.todoButton}
                    />
                    <ActionButton
                      label="Editar"
                      onPress={() => startEdit(todo)}
                      tone="blue"
                      style={styles.todoButton}
                    />
                    <ActionButton
                      label="Borrar"
                      onPress={() => handleDelete(todo)}
                      tone="red"
                      style={styles.todoButton}
                    />
                  </View>
                </GradientCard>
              );
            })}
          </View>
        ) : (
          <GradientCard colors={["#171717", "#0F172A"]}>
            <Text style={styles.emptyTitle}>Aun no hay tareas en esta vista.</Text>
            <Text style={styles.emptyCopy}>
              Crea una nueva tarea o cambia el filtro para explorar la persistencia local y la UI dinamica.
            </Text>
          </GradientCard>
        )}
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
    gap: 16,
  },
  headerCopy: {
    gap: 8,
  },
  eyebrow: {
    color: colors.blue,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
    fontSize: 12,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "900",
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  headerActions: {
    flexDirection: "row",
    gap: 12,
  },
  navPill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  navText: {
    color: colors.white,
    fontWeight: "800",
  },
  cardLabel: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  bigMetric: {
    color: colors.white,
    fontSize: 48,
    fontWeight: "900",
  },
  metricCopy: {
    color: "rgba(255,255,255,0.74)",
    fontSize: 15,
  },
  metricBar: {
    marginTop: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  metricFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: colors.green,
  },
  metricsGrid: {
    flexDirection: "row",
    gap: 14,
  },
  smallCard: {
    flex: 1,
    minHeight: 108,
    justifyContent: "space-between",
  },
  formTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "900",
  },
  formStack: {
    gap: 14,
    marginTop: 12,
  },
  formMeta: {
    gap: 10,
  },
  metaLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },
  buttonFlex: {
    flex: 1,
  },
  listHeader: {
    gap: 12,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "900",
  },
  todoList: {
    gap: 14,
  },
  todoHeader: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  todoTitleBlock: {
    flex: 1,
    gap: 6,
  },
  todoTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "900",
  },
  todoMeta: {
    color: "rgba(255,255,255,0.76)",
    fontSize: 13,
    fontWeight: "700",
  },
  statusPill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  statusLabel: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "900",
  },
  todoDescription: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
  },
  todoActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 16,
  },
  todoButton: {
    minWidth: 108,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: "900",
  },
  emptyCopy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  smallLabel: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 13,
    fontWeight: "800",
  },
  smallValue: {
    color: colors.white,
    fontSize: 34,
    fontWeight: "900",
  },
});
