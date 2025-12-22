import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const SHOPIFY_STORE_DOMAIN = 'rstmotors-s5wwz.myshopify.com';
const SHOPIFY_ACCESS_TOKEN = Deno.env.get('SHOPIFY_ACCESS_TOKEN');

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface OrderRequest {
  email: string;
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email }: OrderRequest = await req.json();

    if (!email) {
      return new Response(
        JSON.stringify({ error: "Email is required" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (!SHOPIFY_ACCESS_TOKEN) {
      console.error("SHOPIFY_ACCESS_TOKEN not configured");
      return new Response(
        JSON.stringify({ error: "Shopify not configured" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // First, find the customer by email using REST Admin API
    const customerSearchUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/customers/search.json?query=email:${encodeURIComponent(email)}`;
    
    const customerResponse = await fetch(customerSearchUrl, {
      method: 'GET',
      headers: {
        'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        'Content-Type': 'application/json',
      },
    });

    if (!customerResponse.ok) {
      const errorText = await customerResponse.text();
      console.error("Customer search failed:", errorText);
      return new Response(
        JSON.stringify({ orders: [] }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const customerData = await customerResponse.json();
    const customers = customerData.customers || [];

    if (customers.length === 0) {
      // No customer found with this email
      return new Response(
        JSON.stringify({ orders: [] }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const customerId = customers[0].id;

    // Fetch orders for this customer
    const ordersUrl = `https://${SHOPIFY_STORE_DOMAIN}/admin/api/2024-01/customers/${customerId}/orders.json?status=any`;
    
    const ordersResponse = await fetch(ordersUrl, {
      method: 'GET',
      headers: {
        'X-Shopify-Access-Token': SHOPIFY_ACCESS_TOKEN,
        'Content-Type': 'application/json',
      },
    });

    if (!ordersResponse.ok) {
      const errorText = await ordersResponse.text();
      console.error("Orders fetch failed:", errorText);
      return new Response(
        JSON.stringify({ orders: [] }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const ordersData = await ordersResponse.json();
    const shopifyOrders = ordersData.orders || [];

    // Transform orders to our format
    const orders = shopifyOrders.map((order: any) => ({
      id: order.id.toString(),
      name: order.name,
      created_at: order.created_at,
      financial_status: order.financial_status,
      fulfillment_status: order.fulfillment_status,
      total_price: order.total_price,
      currency: order.currency,
      order_status_url: order.order_status_url,
      line_items: order.line_items.map((item: any) => ({
        title: item.title,
        quantity: item.quantity,
        price: item.price,
      })),
    }));

    return new Response(
      JSON.stringify({ orders }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );

  } catch (error: any) {
    console.error("Error in get-shopify-orders:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
