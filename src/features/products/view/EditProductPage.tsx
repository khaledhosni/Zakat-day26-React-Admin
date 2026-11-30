import { useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import ProductForm from "./ProductForm";
import { useProductStore } from "../store/product.store";

import type { CreateProductDto } from "../model/product.model";

export default function EditProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const productId = Number(id);

  const {
    selectedProduct,
    categories,
    detailLoading,
    saving,
    error,
    fetchProduct,
    fetchCategories,
    updateProduct,
    clearError,
  } = useProductStore();

  useEffect(() => {
    if (!Number.isInteger(productId) || productId <= 0) {
      return;
    }

    clearError();
    fetchProduct(productId);
    fetchCategories();
  }, [productId, fetchProduct, fetchCategories, clearError]);

  const handleSubmit = async (data: CreateProductDto) => {
    await updateProduct(productId, data);

    navigate("/products");
  };

  if (!Number.isInteger(productId) || productId <= 0) {
    return <div className="p-10">Invalid product ID</div>;
  }

  if (detailLoading) {
    return (
      <div className="p-10 text-center text-slate-500">Loading product...</div>
    );
  }

  if (!selectedProduct || selectedProduct.id !== productId) {
    return (
      <div className="p-10 text-center text-slate-500">
        {error ?? "Loading product..."}
      </div>
    );
  }

  const initialData: CreateProductDto = {
    sku: selectedProduct.sku,
    name: selectedProduct.name,
    description: selectedProduct.description,
    brand: selectedProduct.brand,
    price: Number(selectedProduct.price),
    stock: selectedProduct.stock,
    categoryId: selectedProduct.categoryId,
  };

  return (
    <ProductForm
      key={productId}
      title="Edit Product"
      initialData={initialData}
      categories={categories}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
    />
  );
}
