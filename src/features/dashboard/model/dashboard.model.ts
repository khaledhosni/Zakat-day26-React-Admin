export interface DashboardSummary {
  customers: number;
  products: number;
  orders: number;
  deliveredRevenue: string | number;
  statuses: { status: string; _count: { _all: number } }[];
  lowStock: { id: number; name: string; sku: string; stock: number }[];
}
