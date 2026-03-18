import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export const storageKeys = {
  users: "todo-local-users",
  session: "todo-local-session",
  todos: (userId: string) => `todo-local-tasks:${userId}`,
};

const memoryStorage = new Map<string, string>();

function isAsyncStorageReady() {
  return typeof AsyncStorage?.getItem === "function";
}

async function getItem(key: string) {
  if (Platform.OS === "web" && typeof localStorage !== "undefined") {
    return localStorage.getItem(key);
  }

  if (isAsyncStorageReady()) {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return memoryStorage.get(key) ?? null;
    }
  }

  return memoryStorage.get(key) ?? null;
}

async function setItem(key: string, value: string) {
  if (Platform.OS === "web" && typeof localStorage !== "undefined") {
    localStorage.setItem(key, value);
    return;
  }

  if (isAsyncStorageReady()) {
    try {
      await AsyncStorage.setItem(key, value);
      return;
    } catch {
      memoryStorage.set(key, value);
      return;
    }
  }

  memoryStorage.set(key, value);
}

async function removeItem(key: string) {
  if (Platform.OS === "web" && typeof localStorage !== "undefined") {
    localStorage.removeItem(key);
    return;
  }

  if (isAsyncStorageReady()) {
    try {
      await AsyncStorage.removeItem(key);
      return;
    } catch {
      memoryStorage.delete(key);
      return;
    }
  }

  memoryStorage.delete(key);
}

export async function readStorage<T>(key: string, fallback: T): Promise<T> {
  const rawValue = await getItem(key);
  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

export async function writeStorage<T>(key: string, value: T) {
  await setItem(key, JSON.stringify(value));
}

export async function removeStorage(key: string) {
  await removeItem(key);
}
