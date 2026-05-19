import { ReactNode } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@clerk/react";
import { PublicLayout } from "./PublicLayout";

export function ClientLayout({ children }: { children: ReactNode }) {
  const { isLoaded, isSignedIn } = useAuth();
  const [, setLocation] = useLocation();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-muted/30">
        <div className="animate-pulse text-muted-foreground">Chargement...</div>
      </div>
    );
  }

  if (!isSignedIn) {
    setLocation("/connexion");
    return null;
  }

  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        {children}
      </div>
    </PublicLayout>
  );
}
