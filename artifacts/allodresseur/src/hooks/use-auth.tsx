import { useUser, useClerk } from "@clerk/react";
import { useLocation } from "wouter";

export function useAuth() {
  const { user, isLoaded, isSignedIn } = useUser();
  const { signOut } = useClerk();
  const [, setLocation] = useLocation();

  const logout = () => {
    signOut({ redirectUrl: "/" });
  };

  const client = user
    ? {
        id: null as null,
        name: user.fullName ?? user.firstName ?? user.username ?? "Client",
        email: user.primaryEmailAddress?.emailAddress ?? "",
        phone: user.primaryPhoneNumber?.phoneNumber ?? null,
      }
    : null;

  return {
    token: null,
    role: isSignedIn ? ("client" as const) : null,
    client,
    login: (_token: string, _role: "client" | "admin" | null, _client?: unknown) => {},
    logout,
    isAuthenticated: !!isSignedIn,
    isLoaded,
  };
}

export type Role = "admin" | "client" | null;
