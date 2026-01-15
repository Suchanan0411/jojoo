import { Key } from "react";

// /types/product.ts
export interface Product {
  _id: string;
  name: string;
  price: number;
  colors?: string[];
}