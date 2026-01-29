export type ProductTrendPoint = {
  date: string; // ISO string
  quantity: number;
};

export type ProductTrendResponse = {
  productId: number;
  days: number;
  trend: ProductTrendPoint[];
};
