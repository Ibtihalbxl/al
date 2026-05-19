import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useAdminLogin } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Lock } from "lucide-react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const { toast } = useToast();
  const adminLoginMutation = useAdminLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await adminLoginMutation.mutateAsync({
        data: { password }
      });
      login(res.token, res.role);
      setLocation("/admin/dashboard");
    } catch (error) {
      toast({
        title: "Accès refusé",
        description: "Mot de passe incorrect.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-sidebar flex items-center justify-center px-4">
      <Card className="w-full max-w-sm border-sidebar-border bg-sidebar-accent text-sidebar-accent-foreground shadow-2xl">
        <CardHeader className="text-center pb-8 pt-8">
          <div className="mx-auto w-12 h-12 bg-sidebar rounded-full flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-sidebar-primary" />
          </div>
          <CardTitle className="text-3xl font-serif tracking-tight">
            Allo<span className="text-sidebar-primary">Admin</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Mot de passe administrateur"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-sidebar border-sidebar-border text-center text-lg h-12"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 h-12 text-lg font-medium"
              disabled={adminLoginMutation.isPending}
            >
              {adminLoginMutation.isPending ? "Vérification..." : "Accéder"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
