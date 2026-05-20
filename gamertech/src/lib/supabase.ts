import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  display: string;
  stock: number;
}

export interface Order {
  id: number;
  full_name: string;
  contact: string;
  address: string;
  status: string;
  delivery_date: string | null;
  total_price: string | null;
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_name: string;
  product_price: string;
  product_image: string;
  product_id?: number;
  quantity: number;
  stock: number;
}

export interface StaffMember {
  id: number;
  email: string;
  password: string;
}

export interface CartItem {
  name: string;
  price: string;
  image: string;
  quantity: number;
  stock: number;
}
