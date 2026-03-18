import { Redirect } from "expo-router";

import { AppBackground } from "@/components/app-background";
import { ScreenLoader } from "@/components/screen-loader";
import { useAuth } from "@/context/auth-context";

export default function Index() {
  const { isBootstrapping, session } = useAuth();

  if (isBootstrapping) {
    return (
      <AppBackground>
        <ScreenLoader label="Recuperando sesion local..." />
      </AppBackground>
    );
  }

  return <Redirect href={session ? "/(app)" : "/(auth)"} />;
}
