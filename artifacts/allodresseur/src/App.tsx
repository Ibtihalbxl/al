import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { useClerk } from "@clerk/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { PublicLayout } from "@/components/layout/PublicLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { ClientLayout } from "@/components/layout/ClientLayout";

import Home from "@/pages/public/Home";
import Services from "@/pages/public/Services";
import Shop from "@/pages/public/Shop";
import Cart from "@/pages/public/Cart";
import About from "@/pages/public/About";
import Contact from "@/pages/public/Contact";

import ClientDashboard from "@/pages/client/Dashboard";

import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProducts from "@/pages/admin/Products";
import AdminOrders from "@/pages/admin/Orders";
import AdminServices from "@/pages/admin/Services";
import AdminClients from "@/pages/admin/Clients";

const queryClient = new QueryClient();

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk" as const,
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: "#D4782A",
    colorForeground: "#3D2B1F",
    colorMutedForeground: "#9B8E85",
    colorDanger: "#C0392B",
    colorBackground: "#FDF8F0",
    colorInput: "#FFFFFF",
    colorInputForeground: "#3D2B1F",
    colorNeutral: "#6B4226",
    fontFamily: "'DM Sans', sans-serif",
    borderRadius: "10px",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-[#FDF8F0] rounded-2xl w-[440px] max-w-full overflow-hidden shadow-lg",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-[#3D2B1F] font-serif",
    headerSubtitle: "text-[#9B8E85]",
    socialButtonsBlockButtonText: "text-[#3D2B1F] font-medium",
    formFieldLabel: "text-[#3D2B1F] font-medium",
    footerActionLink: "text-[#D4782A] hover:text-[#F2A84B]",
    footerActionText: "text-[#9B8E85]",
    dividerText: "text-[#9B8E85]",
    identityPreviewEditButton: "text-[#D4782A]",
    formFieldSuccessText: "text-[#2D5A3D]",
    alertText: "text-[#3D2B1F]",
    logoBox: "flex justify-center",
    logoImage: "h-10",
    socialButtonsBlockButton: "border-[#D4782A]/30 hover:bg-[#D4782A]/5",
    formButtonPrimary: "bg-[#D4782A] hover:bg-[#F2A84B] text-white",
    formFieldInput: "bg-white border-[#3D2B1F]/20 text-[#3D2B1F]",
    footerAction: "bg-transparent",
    dividerLine: "bg-[#3D2B1F]/10",
    alert: "border-[#D4782A]/20",
    otpCodeFieldInput: "border-[#D4782A] text-[#3D2B1F]",
    formFieldRow: "",
    main: "",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-muted/30 px-4">
      <SignIn
        routing="path"
        path={`${basePath}/connexion`}
        signUpUrl={`${basePath}/inscription`}
        fallbackRedirectUrl={`${basePath}/espace-client`}
      />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-muted/30 px-4">
      <SignUp
        routing="path"
        path={`${basePath}/inscription`}
        signInUrl={`${basePath}/connexion`}
        fallbackRedirectUrl={`${basePath}/espace-client`}
      />
    </div>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/admin">
        <AdminLogin />
      </Route>
      <Route path="/admin/*">
        <AdminLayout>
          <Switch>
            <Route path="/admin/dashboard" component={AdminDashboard} />
            <Route path="/admin/produits" component={AdminProducts} />
            <Route path="/admin/commandes" component={AdminOrders} />
            <Route path="/admin/services" component={AdminServices} />
            <Route path="/admin/clients" component={AdminClients} />
            <Route component={NotFound} />
          </Switch>
        </AdminLayout>
      </Route>
      <Route path="/connexion/*?" component={SignInPage} />
      <Route path="/inscription/*?" component={SignUpPage} />
      <Route path="/espace-client/*">
        <ClientLayout>
          <Switch>
            <Route path="/espace-client" component={ClientDashboard} />
            <Route component={NotFound} />
          </Switch>
        </ClientLayout>
      </Route>
      <Route>
        <PublicLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/boutique" component={Shop} />
            <Route path="/panier" component={Cart} />
            <Route path="/a-propos" component={About} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </PublicLayout>
      </Route>
    </Switch>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/connexion`}
      signUpUrl={`${basePath}/inscription`}
      localization={{
        signIn: {
          start: {
            title: "Bienvenue",
            subtitle: "Connectez-vous à votre espace client",
          },
        },
        signUp: {
          start: {
            title: "Créer un compte",
            subtitle: "Rejoignez la communauté AlloDresseur",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
