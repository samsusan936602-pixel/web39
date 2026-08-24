export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: string;
  vendor: string;
  productType: string;
  variants: ProductVariant[];
  featured?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
