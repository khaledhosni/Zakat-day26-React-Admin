import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import ProductForm from "./ProductForm";
import { useProductStore } from "../store/product.store";

import type { CreateProductDto } from "../model/product.model";

export default function AddProductPage() {
  const navigate = useNavigate();

  const {
    categories,
    saving,
    error,
    createProduct,
    fetchCategories,
    clearError,
  } = useProductStore();

  useEffect(() => {
    clearError();
    fetchCategories();
  }, [fetchCategories, clearError]);

  const handleSubmit = async (data: CreateProductDto) => {
    await createProduct(data);

    navigate("/products");
  };

  return (
    <ProductForm
      title="Add Product"
      categories={categories}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
    />
  );
}
