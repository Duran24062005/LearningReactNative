export type ToastVariant = "success" | "warning" | "error" | "info";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
};

export type Session = {
  userId: string;
  loggedInAt: string;
};

export type TodoStatus = "pending" | "done";
export type TodoPriority = "focus" | "urgent" | "progress" | "creative";
export type TodoFilter = "all" | "pending" | "done";

export type TodoItem = {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  createdAt: string;
  updatedAt: string;
};
