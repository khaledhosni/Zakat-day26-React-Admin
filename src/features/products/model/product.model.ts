export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  description: string;
  brand: string;
  price: string;
  stock: number;
  active: boolean;
  categoryId: number;
  createdAt: string;
  category: Category;
}

export interface CreateProductDto {
  sku: string;
  name: string;
  description: string;
  brand: string;
  price: number;
  stock: number;
  categoryId: number;
}

export interface UpdateProductDto extends Partial<CreateProductDto> {
  active?: boolean;
}

export interface ProductQuery {
  page: number;
  limit: number;
  search?: string;
  categoryId?: number;
}

export interface ProductResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}
