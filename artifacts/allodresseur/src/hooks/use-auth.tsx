import { useState, useEffect } from "react";
import { useLocation } from "wouter";

export type Role = "admin" | "client" | null;

export function useAuth() {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("allodresseur_token"));
  const [role, setRole] = useState<Role>(() => localStorage.getItem("allodresseur_role") as Role);
  const [client, setClient] = useState<any>(() => {
    const stored = localStorage.getItem("allodresseur_client");
    return stored ? JSON.parse(stored) : null;
  });

  const [, setLocation] = useLocation();

  const login = (newToken: string, newRole: Role, newClient?: any) => {
    localStorage.setItem("allodresseur_token", newToken);
    if (newRole) localStorage.setItem("allodresseur_role", newRole);
    if (newClient) localStorage.setItem("allodresseur_client", JSON.stringify(newClient));
    
    setToken(newToken);
    setRole(newRole);
    setClient(newClient);
  };

  const logout = () => {
    localStorage.removeItem("allodresseur_token");
    localStorage.removeItem("allodresseur_role");
    localStorage.removeItem("allodresseur_client");
    setToken(null);
    setRole(null);
    setClient(null);
    setLocation("/");
  };

  return {
    token,
    role,
    client,
    login,
    logout,
    isAuthenticated: !!token,
  };
}
