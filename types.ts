export interface ProductImage {
  id: number;
  product_id: number;
  color_id: number | null;
  image_url: string;
  alt_text: string;
  sort_order: number;
  is_primary: number;
}

export interface ProductVariant {
  id: number;
  product_id: number;
  sku: string;
  price_override_lkr: number | null;
  size_id: number;
  size_code: string;
  size_label: string;
  color_id: number;
  color_name: string;
  color_hex: string;
  stock: number;
}

export interface ProductReview {
  id: number;
  author_name: string;
  rating: number;
  title: string;
  comment: string;
  verified_purchase: number;
  created_at: string;
}

export interface Product {
  id: number;
  category_id: number;
  category_name: string;
  category_slug: string;
  brand: string;
  name: string;
  slug: string;
  description: string;
  fabric_care: string;
  base_price_lkr: number;
  discount_price_lkr: number | null;
  is_featured: number;
  is_new_arrival: number;
  is_best_seller: number;
  is_seasonal: number;
  avg_rating: number;
  review_count: number;
  sold_count: number;
  active: number;
  images: ProductImage[];
  variants: ProductVariant[];
  totalStock: number;
  reviews?: ProductReview[];
  related?: Product[];
}

export interface Category {
  id: number;
  parent_id: number | null;
  name: string;
  slug: string;
  description: string;
  display_order: number;
  direct_count: number;
}

export interface CartVariantOption {
  id: number;
  size_code: string;
  color_name: string;
  color_hex: string;
  stock: number;
}

export interface CartItem {
  item_id: number;
  quantity: number;
  variant_id: number;
  product_id: number;
  sku: string;
  product_name: string;
  product_slug: string;
  brand: string;
  size_code: string;
  color_name: string;
  color_hex: string;
  stock: number;
  image_url: string;
  unit_price_lkr: number;
  line_total_lkr: number;
  available_variants: CartVariantOption[];
}

export interface CartSnapshot {
  guestToken: string | null;
  items: CartItem[];
  itemCount: number;
  subtotalLkr: number;
  discountLkr: number;
  appliedCoupon: { code: string; description: string } | null;
  freeShippingThresholdLkr: number;
}

export interface AuthUser {
  id: number;
  email: string;
  fullName: string;
  phone: string;
  roles: string[];
}

export interface DistrictTier {
  district: string;
  province: string;
  zone: string;
  estimatedDays: string;
}

export interface Address {
  id: number;
  label: string;
  recipient_name: string;
  phone: string;
  address_line: string;
  city: string;
  district: string;
  postal_code: string;
  is_default: number;
}

export interface OrderItem {
  id: number;
  product_id: number | null;
  variant_id: number | null;
  product_name_snapshot: string;
  sku_snapshot: string;
  size_snapshot: string;
  color_snapshot: string;
  image_url_snapshot: string;
  unit_price_lkr: number;
  quantity: number;
  line_total_lkr: number;
}

export interface Order {
  id: number;
  order_number: string;
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';
  subtotal_lkr: number;
  discount_lkr: number;
  delivery_fee_lkr: number;
  tax_lkr: number;
  total_lkr: number;
  coupon_code: string | null;
  shipping_name: string;
  shipping_email: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_district: string;
  shipping_postal_code: string;
  payment_method: string;
  payment_status: string;
  gateway_reference: string | null;
  courier_name: string | null;
  tracking_number: string | null;
  estimated_delivery: string | null;
  created_at: string;
  items: OrderItem[];
}

export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  image_url: string;
  cta_label: string;
  cta_link: string;
  placement: string;
  active: number;
}
 
