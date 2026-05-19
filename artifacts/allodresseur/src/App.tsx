import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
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
import Login from "@/pages/public/Login";

import ClientDashboard from "@/pages/client/Dashboard";

import AdminLogin from "@/pages/admin/Login";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProducts from "@/pages/admin/Products";
import AdminOrders from "@/pages/admin/Orders";
import AdminServices from "@/pages/admin/Services";
import AdminClients from "@/pages/admin/Clients";

const queryClient = new QueryClient();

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
            <Route path="/connexion" component={Login} />
            <Route component={NotFound} />
          </Switch>
        </PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
