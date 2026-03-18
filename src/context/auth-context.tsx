import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from "react";

import { readStorage, removeStorage, storageKeys, writeStorage } from "@/lib/storage";
import { Session, User } from "@/types/app";

type Credentials = {
  name?: string;
  email: string;
  password: string;
};

type AuthContextValue = {
  isBootstrapping: boolean;
  user: User | null;
  session: Session | null;
  signUp: (values: Required<Credentials>) => Promise<{ ok: boolean; message: string }>;
  signIn: (values: Credentials) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    async function restoreSession() {
      const [storedUsers, storedSession] = await Promise.all([
        readStorage<User[]>(storageKeys.users, []),
        readStorage<Session | null>(storageKeys.session, null),
      ]);

      if (!storedSession) {
        setIsBootstrapping(false);
        return;
      }

      const activeUser = storedUsers.find((item) => item.id === storedSession.userId) ?? null;

      if (!activeUser) {
        await removeStorage(storageKeys.session);
        setIsBootstrapping(false);
        return;
      }

      setSession(storedSession);
      setUser(activeUser);
      setIsBootstrapping(false);
    }

    restoreSession();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isBootstrapping,
      user,
      session,
      async signUp(values) {
        const name = values.name.trim();
        const email = normalizeEmail(values.email);
        const password = values.password.trim();

        if (name.length < 2) {
          return { ok: false, message: "Escribe un nombre de al menos 2 caracteres." };
        }

        if (!email.includes("@")) {
          return { ok: false, message: "Usa un correo valido para el registro local." };
        }

        if (password.length < 4) {
          return { ok: false, message: "La clave local debe tener al menos 4 caracteres." };
        }

        const users = await readStorage<User[]>(storageKeys.users, []);
        const exists = users.some((item) => item.email === email);

        if (exists) {
          return { ok: false, message: "Ese correo ya existe en este dispositivo." };
        }

        const newUser: User = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          name,
          email,
          password,
          createdAt: new Date().toISOString(),
        };

        const nextUsers = [...users, newUser];
        const nextSession: Session = {
          userId: newUser.id,
          loggedInAt: new Date().toISOString(),
        };

        await Promise.all([
          writeStorage(storageKeys.users, nextUsers),
          writeStorage(storageKeys.session, nextSession),
        ]);

        setUser(newUser);
        setSession(nextSession);

        return { ok: true, message: "Cuenta creada y sesion iniciada en local." };
      },
      async signIn(values) {
        const email = normalizeEmail(values.email);
        const password = values.password.trim();

        const users = await readStorage<User[]>(storageKeys.users, []);
        const existingUser = users.find((item) => item.email === email);

        if (!existingUser || existingUser.password !== password) {
          return { ok: false, message: "Correo o clave local incorrectos." };
        }

        const nextSession: Session = {
          userId: existingUser.id,
          loggedInAt: new Date().toISOString(),
        };

        await writeStorage(storageKeys.session, nextSession);

        setUser(existingUser);
        setSession(nextSession);

        return { ok: true, message: "Sesion restaurada. Bienvenido de vuelta." };
      },
      async signOut() {
        await removeStorage(storageKeys.session);
        setSession(null);
        setUser(null);
      },
    }),
    [isBootstrapping, session, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
