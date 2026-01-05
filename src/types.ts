export type CategoryNode = {
  id: string;
  name_ar: string;
  name_en: string;
  children?: CategoryNode[];
};

export type Product = {
  id: string;
  category: string;
  subcategory: string;
  name_ar: string;
  name_en: string;
  price_ils: number;
  old_price_ils?: number;
  rating: number;
  reviews: number;
  badge?: string;
  images: string[];
  colors: string[];
  sizes: string[];
  description_ar: string;
  description_en: string;
  created_at: string;
};
