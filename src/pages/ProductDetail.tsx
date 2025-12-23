import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Loader2, Minus, Plus, ShoppingCart, Shield, Truck, Award, Tag, Package, Barcode, CheckCircle, Heart, Wrench, Car, Box, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { fetchProductByHandle, fetchProducts, ShopifyProduct } from "@/lib/shopify";
import { useCartStore } from "@/stores/cartStore";
import { useWishlistStore } from "@/stores/wishlistStore";
import { toast } from "sonner";
import { useLanguage } from "@/i18n/LanguageContext";
import ProductCard from "@/components/ProductCard";

const ProductDetail = () => {
  const { handle } = useParams<{ handle: string }>();
  const { t } = useLanguage();
  const [product, setProduct] = useState<ShopifyProduct['node'] | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<ShopifyProduct['node']['variants']['edges'][0]['node'] | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const addItem = useCartStore(state => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    const loadProduct = async () => {
      if (!handle) return;
      
      setIsLoading(true);
      try {
        const data = await fetchProductByHandle(handle);
        setProduct(data);
        
        if (data?.variants.edges[0]) {
          const firstVariant = data.variants.edges[0].node;
          setSelectedVariant(firstVariant);
          
          const options: Record<string, string> = {};
          firstVariant.selectedOptions.forEach(opt => {
            options[opt.name] = opt.value;
          });
          setSelectedOptions(options);
        }

        // Fetch related products
        const allProducts = await fetchProducts(8);
        const related = allProducts.filter(p => p.node.handle !== handle).slice(0, 4);
        setRelatedProducts(related);
      } catch (err) {
        console.error("Failed to fetch product:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [handle]);

  const handleOptionChange = (optionName: string, value: string) => {
    const newOptions = { ...selectedOptions, [optionName]: value };
    setSelectedOptions(newOptions);

    // Find matching variant
    const matchingVariant = product?.variants.edges.find(({ node }) => {
      return node.selectedOptions.every(
        opt => newOptions[opt.name] === opt.value
      );
    });

    if (matchingVariant) {
      setSelectedVariant(matchingVariant.node);
    }
  };

  const handleAddToCart = () => {
    if (!product || !selectedVariant) return;

    const productWrapper: ShopifyProduct = {
      node: product
    };

    addItem({
      product: productWrapper,
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      price: selectedVariant.price,
      quantity,
      selectedOptions: selectedVariant.selectedOptions
    });

    toast.success(t.productDetail.addedToCart, {
      description: `${product.title}${selectedVariant.title !== "Default Title" ? ` - ${selectedVariant.title}` : ""}`,
      position: "top-center"
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center py-40">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">{t.productDetail.productNotFound}</h1>
          <p className="text-muted-foreground mb-8">{t.productDetail.productNotFoundDesc}</p>
          <Link to="/shop">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t.productDetail.backToShop}
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const images = product.images.edges;
  const currentImage = images[selectedImageIndex]?.node;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <Link 
            to="/shop" 
            className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t.productDetail.backToShop}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-card border border-border rounded-lg overflow-hidden">
                {currentImage ? (
                  <img
                    src={currentImage.url}
                    alt={currentImage.altText || product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <ShoppingCart className="w-20 h-20" />
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={`w-20 h-20 flex-shrink-0 rounded-md overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === index 
                          ? "border-primary" 
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <img
                        src={img.node.url}
                        alt={img.node.altText || `${product.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {product.title}
                </h1>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold text-primary">
                    {selectedVariant?.price.currencyCode || 'EUR'} {parseFloat(selectedVariant?.price.amount || '0').toFixed(2)}
                  </p>
                  {selectedVariant?.compareAtPrice && parseFloat(selectedVariant.compareAtPrice.amount) > parseFloat(selectedVariant.price.amount) && (
                    <p className="text-xl text-muted-foreground line-through">
                      {selectedVariant.compareAtPrice.currencyCode} {parseFloat(selectedVariant.compareAtPrice.amount).toFixed(2)}
                    </p>
                  )}
                </div>
              </div>

              {/* Klarna Messaging */}
              <div className="bg-secondary/50 border border-border p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <svg width="70" height="24" viewBox="0 0 70 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="70" height="24" rx="4" fill="#FFB3C7"/>
                    <path d="M10.5 7.5H12.5V16.5H10.5V7.5Z" fill="#0A0B09"/>
                    <path d="M17.5 7.5H15.5V16.5H17.5V7.5Z" fill="#0A0B09"/>
                    <path d="M22 7.5H20V16.5H22V11L26 16.5H28.5L24 10.5L28 7.5H25.5L22 10.5V7.5Z" fill="#0A0B09"/>
                    <path d="M33.5 7.5H31.5V16.5H33.5V11C33.5 9.5 34.5 8.5 36 8.5C36.5 8.5 37 8.6 37.5 8.8L38 7.5C37.5 7.3 36.8 7.2 36.2 7.2C35 7.2 34 7.8 33.5 8.7V7.5Z" fill="#0A0B09"/>
                    <path d="M42.5 7.2C40 7.2 38 9.2 38 12C38 14.8 40 16.8 42.5 16.8C43.8 16.8 44.8 16.3 45.5 15.5V16.5H47.5V7.5H45.5V8.5C44.8 7.7 43.8 7.2 42.5 7.2ZM42.8 15C41.2 15 40 13.7 40 12C40 10.3 41.2 9 42.8 9C44.4 9 45.6 10.3 45.6 12C45.6 13.7 44.4 15 42.8 15Z" fill="#0A0B09"/>
                    <path d="M52 10.5C52 9.6 52.7 9 53.6 9C54.5 9 55 9.5 55 10.5V16.5H57V10.2C57 8.3 55.8 7.2 54 7.2C52.8 7.2 51.9 7.8 51.5 8.5C51.1 7.7 50 7.2 48.8 7.2C47.7 7.2 46.8 7.7 46.5 8.5V7.5H44.5V16.5H46.5V10.5C46.5 9.6 47.2 9 48.1 9C49 9 49.5 9.5 49.5 10.5V16.5H51.5V10.5C51.5 9.6 51.2 9 52 9Z" fill="#0A0B09"/>
                    <circle cx="62" cy="14.5" r="2" fill="#0A0B09"/>
                  </svg>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      Pay in 3 interest-free instalments of <span className="font-bold">{selectedVariant?.price.currencyCode || 'EUR'} {(parseFloat(selectedVariant?.price.amount || '0') / 3).toFixed(2)}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">No fees. No interest. No surprises.</p>
                  </div>
                </div>
              </div>

              {/* Express Checkout Buttons */}
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground text-center uppercase tracking-wider">Express Checkout</p>
                <div className="grid grid-cols-2 gap-3">
                  {/* Apple Pay Button */}
                  <Button
                    variant="outline"
                    className="h-12 bg-black hover:bg-black/90 border-black text-white flex items-center justify-center gap-2"
                    onClick={handleAddToCart}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                    </svg>
                    <span className="font-medium">Pay</span>
                  </Button>
                  {/* Google Pay Button */}
                  <Button
                    variant="outline"
                    className="h-12 bg-white hover:bg-gray-50 border-border text-foreground flex items-center justify-center gap-2"
                    onClick={handleAddToCart}
                  >
                    <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
                      <path d="M18.9 7.8V12H17.5V2H21.1C22.1 2 22.9 2.3 23.5 2.9C24.2 3.5 24.5 4.3 24.5 5.2C24.5 6.2 24.2 6.9 23.5 7.5C22.9 8.1 22.1 8.4 21.1 8.4L18.9 8.4V7.8ZM18.9 3.3V7H21.2C21.7 7 22.2 6.8 22.5 6.5C22.9 6.2 23.1 5.7 23.1 5.2C23.1 4.7 22.9 4.2 22.5 3.9C22.2 3.5 21.7 3.3 21.2 3.3H18.9Z" fill="#5F6368"/>
                      <path d="M28.3 5.5C29.3 5.5 30.1 5.8 30.7 6.3C31.3 6.8 31.6 7.6 31.6 8.5V12H30.3V11.1H30.2C29.6 11.9 28.9 12.2 28 12.2C27.2 12.2 26.6 12 26.1 11.5C25.6 11 25.3 10.5 25.3 9.8C25.3 9.1 25.6 8.5 26.1 8.1C26.7 7.7 27.4 7.5 28.3 7.5C29.1 7.5 29.7 7.6 30.2 7.9V7.6C30.2 7.1 30 6.7 29.7 6.4C29.3 6.1 28.9 5.9 28.4 5.9C27.6 5.9 27 6.3 26.6 6.9L25.4 6.2C26 5.3 27 5.5 28.3 5.5ZM26.8 9.8C26.8 10.1 26.9 10.4 27.2 10.6C27.5 10.8 27.8 10.9 28.2 10.9C28.7 10.9 29.2 10.7 29.6 10.3C30 9.9 30.2 9.5 30.2 9C29.8 8.7 29.2 8.5 28.5 8.5C27.9 8.5 27.5 8.6 27.1 8.9C26.9 9.2 26.8 9.5 26.8 9.8Z" fill="#5F6368"/>
                      <path d="M37.4 5.7L33.6 14.5H32.2L33.6 11.5L31 5.7H32.5L34.3 10L36.1 5.7H37.4Z" fill="#5F6368"/>
                      <path d="M13.1 7.1C13.1 6.7 13.1 6.3 13 5.9H6.7V8.2H10.3C10.1 9.1 9.6 9.8 8.9 10.3V12H11.1C12.4 10.8 13.1 9.1 13.1 7.1Z" fill="#4285F4"/>
                      <path d="M6.7 13.9C8.4 13.9 9.8 13.4 10.8 12.5L8.6 10.8C8 11.2 7.4 11.4 6.7 11.4C5 11.4 3.6 10.2 3.1 8.6H0.9V10.4C2 12.5 4.2 13.9 6.7 13.9Z" fill="#34A853"/>
                      <path d="M3.1 8.6C2.9 8 2.8 7.5 2.8 7C2.8 6.5 2.9 6 3.1 5.4V3.6H0.9C0.3 4.8 0 6.1 0 7.5C0 8.9 0.3 10.2 0.9 11.4L3.1 9.6V8.6Z" fill="#FBBC05"/>
                      <path d="M6.7 2.6C7.6 2.6 8.4 2.9 9 3.5L10.8 1.7C9.7 0.6 8.3 0 6.7 0C4.2 0 2 1.4 0.9 3.5L3.1 5.3C3.6 3.8 5 2.6 6.7 2.6Z" fill="#EA4335"/>
                    </svg>
                  </Button>
                </div>
              </div>

              {/* Options */}
              {product.options.filter(opt => opt.name !== "Title" || opt.values[0] !== "Default Title").map((option) => (
                <div key={option.name}>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {option.name}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {option.values.map((value) => (
                      <button
                        key={value}
                        onClick={() => handleOptionChange(option.name, value)}
                        className={`px-4 py-2 border rounded-md text-sm transition-colors ${
                          selectedOptions[option.name] === value
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t.productDetail.quantity}
                </label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center text-lg font-medium text-foreground">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  disabled={!selectedVariant?.availableForSale}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {selectedVariant?.availableForSale ? t.productDetail.addToCart : t.productDetail.outOfStock}
                </Button>
                <Button
                  onClick={() => {
                    if (!product) return;
                    const productWrapper: ShopifyProduct = { node: product };
                    const wishlisted = isInWishlist(product.id);
                    if (wishlisted) {
                      removeFromWishlist(product.id);
                      toast.success(t.productDetail.removedFromWishlist, {
                        description: product.title,
                        position: "top-center"
                      });
                    } else {
                      addToWishlist(productWrapper);
                      toast.success(t.productDetail.addedToWishlist, {
                        description: product.title,
                        position: "top-center"
                      });
                    }
                  }}
                  size="lg"
                  variant="outline"
                  className={`px-4 ${product && isInWishlist(product.id) ? "text-destructive border-destructive" : ""}`}
                >
                  <Heart className={`w-5 h-5 ${product && isInWishlist(product.id) ? "fill-current" : ""}`} />
                </Button>
              </div>

              {/* Product Info Section */}
              <div className="grid grid-cols-2 gap-4 py-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <Tag className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xs text-muted-foreground">{t.productDetail.brand}</span>
                    <p className="text-sm font-medium text-foreground">{product.vendor || "RST Performance"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xs text-muted-foreground">{t.productDetail.sku}</span>
                    <p className="text-sm font-medium text-foreground">{selectedVariant?.sku || "N/A"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Barcode className="w-5 h-5 text-primary" />
                  <div>
                    <span className="text-xs text-muted-foreground">{t.productDetail.ean}</span>
                    <p className="text-sm font-medium text-foreground">{selectedVariant?.barcode || "N/A"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className={`w-5 h-5 ${selectedVariant?.availableForSale ? "text-green-500" : "text-destructive"}`} />
                  <div>
                    <span className="text-xs text-muted-foreground">{t.productDetail.availability}</span>
                    <p className={`text-sm font-medium ${selectedVariant?.availableForSale ? "text-green-500" : "text-destructive"}`}>
                      {selectedVariant?.availableForSale ? t.productDetail.inStock : t.productDetail.notAvailable}
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{t.productDetail.securePayment}</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{t.productDetail.fastShipping}</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{t.productDetail.warranty}</span>
                </div>
              </div>
            </div>
          </div>

          {product.description && (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                {t.productDetail.productDescription}
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-4xl">
                {product.description}
              </p>
            </div>
          )}

          {/* Specifications Accordion */}
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
              {t.productDetail.specifications}
            </h2>
            <Accordion type="single" collapsible className="w-full max-w-4xl">
              {product.compatibility?.value && (
                <AccordionItem value="compatibility">
                  <AccordionTrigger className="text-foreground">
                    <div className="flex items-center gap-3">
                      <Car className="w-5 h-5 text-primary" />
                      {t.productDetail.specCompatibility}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {product.compatibility.value}
                  </AccordionContent>
                </AccordionItem>
              )}
              {product.installation?.value && (
                <AccordionItem value="installation">
                  <AccordionTrigger className="text-foreground">
                    <div className="flex items-center gap-3">
                      <Wrench className="w-5 h-5 text-primary" />
                      {t.productDetail.specInstallation}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {product.installation.value}
                  </AccordionContent>
                </AccordionItem>
              )}
              {product.materials?.value && (
                <AccordionItem value="materials">
                  <AccordionTrigger className="text-foreground">
                    <div className="flex items-center gap-3">
                      <Box className="w-5 h-5 text-primary" />
                      {t.productDetail.specMaterials}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {product.materials.value}
                  </AccordionContent>
                </AccordionItem>
              )}
              {product.dimensions?.value && (
                <AccordionItem value="dimensions">
                  <AccordionTrigger className="text-foreground">
                    <div className="flex items-center gap-3">
                      <Ruler className="w-5 h-5 text-primary" />
                      {t.productDetail.specDimensions}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {product.dimensions.value}
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16 pt-12 border-t border-border">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-8">
                {t.productDetail.relatedProducts}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.node.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
