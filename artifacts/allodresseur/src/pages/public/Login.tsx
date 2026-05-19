import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useClientLogin, useClientRegister } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login: setAuthData } = useAuth();
  const { toast } = useToast();
  
  const loginMutation = useClientLogin();
  const registerMutation = useClientRegister();
  
  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginMutation.mutateAsync({
        data: { email: loginEmail, password: loginPassword }
      });
      setAuthData(res.token, res.role, res.client);
      toast({ title: "Connexion réussie", description: "Bienvenue dans votre espace." });
      setLocation("/espace-client");
    } catch (error) {
      toast({ 
        title: "Erreur de connexion", 
        description: "Email ou mot de passe incorrect.",
        variant: "destructive" 
      });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await registerMutation.mutateAsync({
        data: { name: regName, email: regEmail, phone: regPhone, password: regPassword }
      });
      setAuthData(res.token, res.role, res.client);
      toast({ title: "Inscription réussie", description: "Votre compte a été créé avec succès." });
      setLocation("/espace-client");
    } catch (error) {
      toast({ 
        title: "Erreur d'inscription", 
        description: "Une erreur est survenue lors de la création de votre compte.",
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4 flex items-center justify-center">
      <Card className="w-full max-w-md border-border shadow-md">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-serif text-primary">Espace Client</CardTitle>
          <CardDescription>Gérez vos commandes et vos informations</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="login" className="w-full mt-4">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-muted">
              <TabsTrigger value="login" className="data-[state=active]:bg-background">Connexion</TabsTrigger>
              <TabsTrigger value="register" className="data-[state=active]:bg-background">Créer un compte</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    required 
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Mot de passe</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
                  disabled={loginMutation.isPending}
                >
                  {loginMutation.isPending ? "Connexion..." : "Se connecter"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="register">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-name">Nom complet</Label>
                  <Input 
                    id="reg-name" 
                    required 
                    value={regName}
                    onChange={e => setRegName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-email">Email</Label>
                  <Input 
                    id="reg-email" 
                    type="email" 
                    required 
                    value={regEmail}
                    onChange={e => setRegEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-phone">Téléphone</Label>
                  <Input 
                    id="reg-phone" 
                    type="tel" 
                    value={regPhone}
                    onChange={e => setRegPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reg-password">Mot de passe</Label>
                  <Input 
                    id="reg-password" 
                    type="password" 
                    required 
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-2"
                  disabled={registerMutation.isPending}
                >
                  {registerMutation.isPending ? "Création..." : "Créer mon compte"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
