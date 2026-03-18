import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from "react";

import { useAuth } from "@/context/auth-context";
import { readStorage, storageKeys, writeStorage } from "@/lib/storage";
import { TodoFilter, TodoItem, TodoPriority, TodoStatus } from "@/types/app";

type TodoDraft = {
  title: string;
  description?: string;
  priority: TodoPriority;
};

type TodoContextValue = {
  todos: TodoItem[];
  filter: TodoFilter;
  visibleTodos: TodoItem[];
  isLoading: boolean;
  setFilter: (value: TodoFilter) => void;
  createTodo: (draft: TodoDraft) => Promise<void>;
  updateTodo: (id: string, draft: TodoDraft) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
};

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export function TodosProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadTodos() {
      if (!user) {
        setTodos([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      const storedTodos = await readStorage<TodoItem[]>(storageKeys.todos(user.id), []);
      setTodos(storedTodos);
      setIsLoading(false);
    }

    loadTodos();
  }, [user]);

  async function persistTodos(nextTodos: TodoItem[]) {
    setTodos(nextTodos);

    if (!user) {
      return;
    }

    await writeStorage(storageKeys.todos(user.id), nextTodos);
  }

  const visibleTodos = useMemo(() => {
    if (filter === "all") {
      return todos;
    }

    return todos.filter((item) => item.status === filter);
  }, [filter, todos]);

  const value = useMemo<TodoContextValue>(
    () => ({
      todos,
      filter,
      visibleTodos,
      isLoading,
      setFilter,
      async createTodo(draft) {
        const now = new Date().toISOString();
        const nextTodo: TodoItem = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          title: draft.title.trim(),
          description: draft.description?.trim(),
          priority: draft.priority,
          status: "pending",
          createdAt: now,
          updatedAt: now,
        };

        await persistTodos([nextTodo, ...todos]);
      },
      async updateTodo(id, draft) {
        const nextTodos = todos.map((item) =>
          item.id === id
            ? {
                ...item,
                title: draft.title.trim(),
                description: draft.description?.trim(),
                priority: draft.priority,
                updatedAt: new Date().toISOString(),
              }
            : item
        );

        await persistTodos(nextTodos);
      },
      async toggleTodo(id) {
        const nextTodos = todos.map((item) =>
          item.id === id
            ? {
                ...item,
                status: (item.status === "done" ? "pending" : "done") as TodoStatus,
                updatedAt: new Date().toISOString(),
              }
            : item
        );

        await persistTodos(nextTodos);
      },
      async deleteTodo(id) {
        await persistTodos(todos.filter((item) => item.id !== id));
      },
    }),
    [filter, isLoading, todos, user, visibleTodos]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodos() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodos must be used within TodosProvider");
  }

  return context;
}
