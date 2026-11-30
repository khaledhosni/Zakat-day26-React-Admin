import { create } from "zustand";

import type {
  Product,
  Category,
  CreateProductDto,
  UpdateProductDto,
} from "../model/product.model";
import { productRepository } from "../repository/product.repositpory";

interface ProductState {
  products: Product[];
  selectedProduct: Product | null;
  categories: Category[];

  loading: boolean;
  detailLoading: boolean;
  saving: boolean;
  error: string | null;

  page: number;
  limit: number;
  total: number;
  search: string;
  categoryId: number | undefined;

  fetchProducts: () => Promise<void>;
  fetchProduct: (id: number) => Promise<void>;
  fetchCategories: () => Promise<void>;

  createProduct: (data: CreateProductDto) => Promise<void>;

  updateProduct: (id: number, data: UpdateProductDto) => Promise<void>;

  deleteProduct: (id: number) => Promise<void>;

  toggleActive: (product: Product) => Promise<void>;

  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  setCategory: (categoryId?: number) => void;

  clearError: () => void;
}

// Request IDs to handle race conditions for list and detail requests
// example: if multiple fetchProducts requests are made simultaneously, only the latest one will update the state.
let listRequestId = 0;
let detailRequestId = 0;

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  selectedProduct: null,
  categories: [],

  loading: false,
  detailLoading: false,
  saving: false,
  error: null,

  page: 1,
  limit: 20,
  total: 0,
  search: "",
  categoryId: undefined,

  // Get all products
  fetchProducts: async () => {
    const requestId = ++listRequestId;

    set({
      loading: true,
      error: null,
    });

    try {
      const { page, limit, search, categoryId } = get();

      const response = await productRepository.getAll({
        page,
        limit,
        search: search || undefined,
        categoryId,
      });

      if (requestId !== listRequestId) return;

      if (!Array.isArray(response.data)) {
        throw new Error("Invalid products response");
      }

      set({
        products: response.data,
        total: response.total,
      });
    } catch (error) {
      if (requestId === listRequestId) {
        console.error(error);

        set({
          products: [],
          total: 0,
          error: "Failed to load products",
        });
      }
    } finally {
      if (requestId === listRequestId) {
        set({ loading: false });
      }
    }
  },

  // Get product by ID
  fetchProduct: async (id) => {
    const requestId = ++detailRequestId;

    set({
      detailLoading: true,
      error: null,
      selectedProduct: null,
    });

    try {
      const product = await productRepository.getById(id);

      if (requestId === detailRequestId) {
        set({ selectedProduct: product });
      }
    } catch {
      if (requestId === detailRequestId) {
        set({ error: "Failed to load product" });
      }
    } finally {
      if (requestId === detailRequestId) {
        set({ detailLoading: false });
      }
    }
  },

  // Get categories
  fetchCategories: async () => {
    try {
      const categories = await productRepository.getCategories();

      set({ categories });
    } catch {
      set({ error: "Failed to load categories" });
    }
  },

  // Create product
  createProduct: async (data) => {
    set({ saving: true, error: null });

    try {
      await productRepository.create(data);
      set({ page: 1 });
    } catch (error) {
      set({ error: "Failed to create product" });
      throw error;
    } finally {
      set({ saving: false });
    }
  },

  // Update product
  updateProduct: async (id, data) => {
    set({ saving: true, error: null });

    try {
      await productRepository.update(id, data);
    } catch (error) {
      set({ error: "Failed to update product" });
      throw error;
    } finally {
      set({ saving: false });
    }
  },

  // Delete product
  deleteProduct: async (id) => {
    set({ saving: true, error: null });

    try {
      await productRepository.remove(id);

      const { products, page } = get();

      if (products.length === 1 && page > 1) {
        set({ page: page - 1 });
      }

      await get().fetchProducts();
    } catch (error) {
      set({ error: "Failed to delete product" });
      throw error;
    } finally {
      set({ saving: false });
    }
  },

  // Activate or deactivate product
  toggleActive: async (product) => {
    await get().updateProduct(product.id, {
      active: !product.active,
    });

    await get().fetchProducts();
  },

  // Pagination
  setPage: (page) => set({ page }),

  // Search
  setSearch: (search) =>
    set({
      search,
      page: 1,
    }),

  // Category filtering
  setCategory: (categoryId) =>
    set({
      categoryId,
      page: 1,
    }),

  clearError: () => set({ error: null }),
}));
