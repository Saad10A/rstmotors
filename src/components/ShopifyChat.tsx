import { useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const SHOPIFY_STORE_DOMAIN = 'rstmotors-s5wwz.myshopify.com';

export const ShopifyChat = () => {
  const { language } = useLanguage();

  useEffect(() => {
    // Check if script already exists
    if (document.getElementById('shopify-chat-script')) {
      return;
    }

    // Create and inject the Shopify Chat script
    const script = document.createElement('script');
    script.id = 'shopify-chat-script';
    script.async = true;
    script.src = `https://cdn.shopify.com/shopifycloud/shopify_chat/storefront/shopifyChatV1.js?shop=${SHOPIFY_STORE_DOMAIN}`;
    
    // Set locale attribute
    script.setAttribute('data-locale', language === 'it' ? 'it' : 'en');
    
    document.body.appendChild(script);

    return () => {
      // Cleanup on unmount
      const existingScript = document.getElementById('shopify-chat-script');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  // Update locale when language changes
  useEffect(() => {
    const shopifyLocale = language === 'it' ? 'it' : 'en';
    
    // Try to update Shopify Chat locale if available
    if (typeof window !== 'undefined') {
      const win = window as any;
      if (win.ShopifyChat?.updateLocale) {
        win.ShopifyChat.updateLocale(shopifyLocale);
      }
      // Also try the inbox widget
      if (win.Shopify?.Inbox?.setLocale) {
        win.Shopify.Inbox.setLocale(shopifyLocale);
      }
    }
  }, [language]);

  return null; // This component doesn't render anything visible
};

export default ShopifyChat;
