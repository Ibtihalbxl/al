import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { PublicLayout } from "./PublicLayout";

export function ClientLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, role } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isAuthenticated || role !== "client") {
      setLocation("/connexion");
    }
  }, [isAuthenticated, role, setLocation]);

  if (!isAuthenticated || role !== "client") {
    return null; // Will redirect
  }

  // Wraps the client area in the public layout so they still see the main site navigation
  return (
    <PublicLayout>
      <div className="container mx-auto px-4 py-8">
        {children}
      </div>
    </PublicLayout>
  );
}
