import { api } from "../../../core/api/axios.client";
import type {
  Product,
  ProductQuery,
  ProductResponse,
  CreateProductDto,
  UpdateProductDto,
  Category,
} from "../model/product.model";

export const productRepository = {
  async getAll(query: ProductQuery): Promise<ProductResponse> {
    const response = await api.get<ProductResponse>("/products/admin", {
      params: query,
    });

    return response.data;
  },

  async getById(id: number): Promise<Product> {
    const response = await api.get<Product>(`/products/${id}`);

    return response.data;
  },

  async create(data: CreateProductDto): Promise<void> {
    await api.post("/products", data);
  },

  async update(id: number, data: UpdateProductDto): Promise<void> {
    await api.patch(`/products/${id}`, data);
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>("/categories");

    return response.data;
  },
};
