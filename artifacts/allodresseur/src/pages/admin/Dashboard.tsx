import { useGetDashboardStats, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Users, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetDashboardStats({
    query: { queryKey: getGetDashboardStatsQueryKey() }
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Skeleton className="h-[400px] w-full rounded-xl" />
          <Skeleton className="h-[400px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary">Vue d'ensemble</h1>
        <p className="text-muted-foreground">Aperçu de l'activité de votre entreprise</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Chiffre d'affaires</p>
              <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-secondary" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-foreground">{stats?.totalRevenue || 0}</h2>
              <span className="text-sm font-medium text-muted-foreground">MAD</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Commandes</p>
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-foreground">{stats?.totalOrders || 0}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Clients</p>
              <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-foreground">{stats?.totalClients || 0}</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-muted-foreground">Produits Actifs</p>
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <Package className="w-5 h-5 text-accent" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-foreground">{stats?.totalProducts || 0}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="border-border shadow-sm">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" /> Commandes récentes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {stats?.recentOrders && stats.recentOrders.length > 0 ? (
              <div className="divide-y divide-border">
                {stats.recentOrders.map(order => (
                  <div key={order.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="font-medium text-foreground">{order.clientName}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(order.createdAt), "d MMM HH:mm", { locale: fr })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{order.total} MAD</p>
                      <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground capitalize">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                Aucune commande récente
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Products - Assuming it's in the stats or we'd just render a placeholder for now as it's optional in schema */}
        <Card className="border-border shadow-sm">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5" /> Vue d'ensemble rapide
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-50 py-12">
              <TrendingUp className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground">Les graphiques détaillés seront disponibles<br/>quand vous aurez plus de données.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
