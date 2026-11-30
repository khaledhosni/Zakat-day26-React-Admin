import { useState } from "react";
import type { FormEvent } from "react";

import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft, LoaderCircle } from "lucide-react";

import type { CreateProductDto, Category } from "../model/product.model";

interface ProductFormProps {
  title: string;
  initialData?: CreateProductDto;
  categories: Category[];
  saving: boolean;
  error: string | null;

  onSubmit: (data: CreateProductDto) => Promise<void>;
}

const emptyProduct: CreateProductDto = {
  sku: "",
  name: "",
  description: "",
  brand: "",
  price: 0,
  stock: 0,
  categoryId: 0,
};

const inputClass = `
  w-full rounded-xl border border-slate-300
  bg-white px-4 py-3 text-slate-900
  outline-none transition
  focus:border-blue-500
  focus:ring-2 focus:ring-blue-100
`;

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

export default function ProductForm({
  title,
  initialData,
  categories,
  saving,
  error,
  onSubmit,
}: ProductFormProps) {
  const navigate = useNavigate();

  const [form, setForm] = useState<CreateProductDto>(
    initialData ?? emptyProduct,
  );

  const changeField = <K extends keyof CreateProductDto>(
    key: K,
    value: CreateProductDto[K],
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      await onSubmit({
        ...form,
        name: form.name.trim(),
        sku: form.sku.trim(),
        brand: form.brand.trim(),
        description: form.description.trim(),
      });
    } catch {
      // Error is displayed through the store.
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => navigate("/products")}
            className="rounded-xl border border-slate-200
                       bg-white p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900">{title}</h1>

            <p className="mt-1 text-slate-500">Manage product information</p>
          </div>
        </div>

        {error && (
          <div
            className="mb-5 rounded-xl bg-red-50
                          p-4 text-red-700"
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200
                     bg-white p-6 shadow-sm"
        >
          <h2 className="mb-6 text-lg font-semibold">Product Information</h2>

          <div
            className="grid grid-cols-1 gap-6
                          md:grid-cols-2"
          >
            {/* Product name */}
            <div>
              <label className={labelClass}>Product Name</label>

              <input
                required
                className={inputClass}
                value={form.name}
                placeholder="Enter product name"
                onChange={(e) => changeField("name", e.target.value)}
              />
            </div>

            {/* SKU */}
            <div>
              <label className={labelClass}>SKU</label>

              <input
                required
                className={inputClass}
                value={form.sku}
                placeholder="PRD-001"
                onChange={(e) => changeField("sku", e.target.value)}
              />
            </div>

            {/* Brand */}
            <div>
              <label className={labelClass}>Brand</label>

              <input
                required
                className={inputClass}
                value={form.brand}
                placeholder="Enter brand"
                onChange={(e) => changeField("brand", e.target.value)}
              />
            </div>

            {/* Category */}
            <div>
              <label className={labelClass}>Category</label>

              <select
                required
                className={inputClass}
                value={form.categoryId || ""}
                onChange={(e) =>
                  changeField("categoryId", Number(e.target.value))
                }
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className={labelClass}>Price</label>

              <input
                required
                type="number"
                min="0"
                step="0.01"
                className={inputClass}
                value={form.price}
                onChange={(e) => changeField("price", Number(e.target.value))}
              />
            </div>

            {/* Stock */}
            <div>
              <label className={labelClass}>Stock Quantity</label>

              <input
                required
                type="number"
                min="0"
                step="1"
                className={inputClass}
                value={form.stock}
                onChange={(e) => changeField("stock", Number(e.target.value))}
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className={labelClass}>Description</label>

              <textarea
                required
                rows={5}
                className={inputClass}
                value={form.description}
                placeholder="Enter product description"
                onChange={(e) => changeField("description", e.target.value)}
              />
            </div>
          </div>

          {/* Form actions */}
          <div
            className="mt-8 flex justify-end gap-3
                          border-t border-slate-200 pt-6"
          >
            <button
              type="button"
              disabled={saving}
              onClick={() => navigate("/products")}
              className="rounded-xl border border-slate-300
                         px-6 py-3 font-medium
                         hover:bg-slate-50
                         disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2
                         rounded-xl bg-blue-600
                         px-6 py-3 font-medium text-white
                         hover:bg-blue-700
                         disabled:opacity-50"
            >
              {saving ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {saving ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
