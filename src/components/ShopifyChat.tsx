import { useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const SHOPIFY_STORE_DOMAIN = 'rstmotors-s5wwz.myshopify.com';
// To get your Shop ID: Go to Shopify Admin > Settings > check the URL which contains your shop ID
// Or look in Shopify Inbox app settings for "Shop ID"
// The shop ID is a numeric value like "10050925397" (the middle numbers from your domain pattern)
const SHOPIFY_SHOP_ID = '100509253973'; // Extracted from domain pattern

export const ShopifyChat = () => {
  const { language } = useLanguage();

  useEffect(() => {
    // Check if script already exists
    if (document.getElementById('shopify-inbox-script')) {
      return;
    }

    // Build the script URL with all required parameters
    const baseUrl = 'https://cdn.shopify.com/shopifycloud/shopify_chat/storefront/shopifyChatV1.js';
    const params = new URLSearchParams({
      v: 'V1',
      api_env: 'production',
      shop_id: SHOPIFY_SHOP_ID,
      shop: SHOPIFY_STORE_DOMAIN,
      c: '#000000', // button color
      s: 'icon', // style: icon or text
      p: 'button_right', // horizontal position
      vp: 'lowest', // vertical position
      i: 'chat_bubble', // icon type
      t: 'chat_with_us', // button text
    });

    const script = document.createElement('script');
    script.id = 'shopify-inbox-script';
    script.async = true;
    script.src = `${baseUrl}?${params.toString()}`;
    
    document.body.appendChild(script);

    return () => {
      const existingScript = document.getElementById('shopify-inbox-script');
      if (existingScript) {
        existingScript.remove();
      }
      // Also remove the chat widget container if it exists
      const chatContainer = document.getElementById('shopify-chat');
      if (chatContainer) {
        chatContainer.remove();
      }
    };
  }, []);

  // Update locale when language changes
  useEffect(() => {
    const shopifyLocale = language === 'it' ? 'it' : 'en';
    
    if (typeof window !== 'undefined') {
      const win = window as any;
      if (win.ShopifyChat?.updateLocale) {
        win.ShopifyChat.updateLocale(shopifyLocale);
      }
      if (win.Shopify?.Inbox?.setLocale) {
        win.Shopify.Inbox.setLocale(shopifyLocale);
      }
    }
  }, [language]);

  return null;
};

export default ShopifyChat;
