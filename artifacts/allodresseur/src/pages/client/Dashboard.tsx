import { useUser } from "@clerk/react";
import { useListOrders, getListOrdersQueryKey } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Package, Clock, CheckCircle, Truck, XCircle, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const STATUS_INFO: Record<string, { label: string; icon: typeof Clock; colorClass: string }> = {
  pending: { label: "En attente", icon: Clock, colorClass: "text-amber-500 bg-amber-500/10" },
  processing: { label: "En traitement", icon: Package, colorClass: "text-blue-500 bg-blue-500/10" },
  shipped: { label: "Expédiée", icon: Truck, colorClass: "text-indigo-500 bg-indigo-500/10" },
  delivered: { label: "Livrée", icon: CheckCircle, colorClass: "text-green-500 bg-green-500/10" },
  cancelled: { label: "Annulée", icon: XCircle, colorClass: "text-red-500 bg-red-500/10" },
};

export default function ClientDashboard() {
  const { user, isLoaded } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;

  const { data: orders, isLoading } = useListOrders(
    { clientEmail: email },
    { query: { enabled: !!email, queryKey: getListOrdersQueryKey({ clientEmail: email }) } }
  );

  if (!isLoaded) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-32 w-full" />)}
      </div>
    );
  }

  if (!user) return null;

  const fullName = user.fullName ?? user.firstName ?? user.username ?? "Client";
  const phone = user.primaryPhoneNumber?.phoneNumber ?? null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-primary mb-2">Mon Espace</h1>
        <p className="text-muted-foreground">Bienvenue, {fullName}. Gérez vos informations et suivez vos commandes.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="md:col-span-1 border-border h-fit" data-testid="card-profile">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5" /> Informations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Nom complet</p>
              <p className="font-medium text-foreground" data-testid="text-username">{fullName}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="font-medium text-foreground" data-testid="text-email">{email}</p>
            </div>
            {phone && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Téléphone</p>
                <p className="font-medium text-foreground">{phone}</p>
              </div>
            )}
            <div className="pt-4 mt-4 border-t border-border">
              <p className="text-sm font-medium text-muted-foreground">Membre depuis</p>
              <p className="font-medium text-foreground">
                {user.createdAt
                  ? format(new Date(user.createdAt), "d MMMM yyyy", { locale: fr })
                  : "—"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Orders Card */}
        <Card className="md:col-span-2 border-border" data-testid="card-orders">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package className="w-5 h-5" /> Mes Commandes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => <Skeleton key={i} className="h-32 w-full" />)}
              </div>
            ) : orders && orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => {
                  const statusInfo = STATUS_INFO[order.status] ?? { label: order.status, icon: AlertCircle, colorClass: "text-muted-foreground bg-muted" };
                  const StatusIcon = statusInfo.icon;
                  return (
                    <div key={order.id} className="border border-border rounded-lg p-4 bg-card hover:bg-accent/5 transition-colors" data-testid={`card-order-${order.id}`}>
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4 pb-4 border-b border-border">
                        <div>
                          <p className="font-bold text-primary">Commande #{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {format(new Date(order.createdAt), "d MMMM yyyy à HH:mm", { locale: fr })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusInfo.colorClass}`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            {statusInfo.label}
                          </span>
                          <span className="font-bold text-lg text-primary">{order.total} MAD</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span className="text-foreground">{item.quantity}x {item.name}</span>
                            <span className="text-muted-foreground">{item.price * item.quantity} MAD</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 bg-muted/30 rounded-lg">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Vous n'avez pas encore passé de commande.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
