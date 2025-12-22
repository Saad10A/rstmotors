import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, Loader2, Package, RefreshCw, ExternalLink } from 'lucide-react';
import logo from '@/assets/logo.png';

interface ShopifyOrder {
  id: string;
  name: string;
  created_at: string;
  financial_status: string;
  fulfillment_status: string | null;
  total_price: string;
  currency: string;
  line_items: Array<{
    title: string;
    quantity: number;
    price: string;
  }>;
  order_status_url?: string;
}

const AccountOrders = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const [orders, setOrders] = useState<ShopifyOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const fetchOrders = async (showRefreshToast = false) => {
    if (!user?.email) return;
    
    if (showRefreshToast) {
      setIsRefreshing(true);
    }

    try {
      const { data, error } = await supabase.functions.invoke('get-shopify-orders', {
        body: { email: user.email }
      });

      if (error) {
        console.error('Error fetching orders:', error);
        toast.error(t.orders.fetchError);
      } else if (data?.orders) {
        setOrders(data.orders);
        if (showRefreshToast) {
          toast.success(t.orders.refreshed);
        }
      }
    } catch (err) {
      console.error('Error:', err);
      toast.error(t.orders.fetchError);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchOrders();
    }
  }, [user?.email]);

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'paid':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'refunded':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getFulfillmentColor = (status: string | null) => {
    switch (status?.toLowerCase()) {
      case 'fulfilled':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'partial':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'unfulfilled':
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/account" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>{t.orders.backToAccount}</span>
          </Link>
          <Link to="/">
            <img src={logo} alt="RST" className="h-10" />
          </Link>
          <div className="w-24" />
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-heading font-bold">{t.orders.title}</h1>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchOrders(true)}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              {t.orders.refresh}
            </Button>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-16 bg-card border border-border">
              <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h2 className="text-xl font-heading font-bold mb-2">{t.orders.noOrders}</h2>
              <p className="text-muted-foreground mb-6">{t.orders.noOrdersDesc}</p>
              <Button asChild>
                <Link to="/shop">{t.orders.startShopping}</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-card border border-border p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-heading font-bold text-lg">{t.orders.order} {order.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className={getStatusColor(order.financial_status)}>
                        {order.financial_status}
                      </Badge>
                      <Badge variant="outline" className={getFulfillmentColor(order.fulfillment_status)}>
                        {order.fulfillment_status || 'unfulfilled'}
                      </Badge>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 space-y-2">
                    {order.line_items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.title} × {item.quantity}
                        </span>
                        <span>{order.currency} {item.price}</span>
                      </div>
                    ))}
                    {order.line_items.length > 3 && (
                      <p className="text-sm text-muted-foreground">
                        +{order.line_items.length - 3} {t.orders.moreItems}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <span className="font-bold text-lg">
                      {order.currency} {order.total_price}
                    </span>
                    {order.order_status_url && (
                      <Button variant="outline" size="sm" asChild>
                        <a href={order.order_status_url} target="_blank" rel="noopener noreferrer">
                          {t.orders.viewDetails}
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AccountOrders;
