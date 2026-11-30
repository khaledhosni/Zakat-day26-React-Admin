import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  CheckCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import { useProductStore } from "../store/product.store";

export default function ProductsPage() {
  const navigate = useNavigate();

  const {
    products,
    categories,
    loading,
    saving,
    error,
    page,
    limit,
    total,
    search,
    categoryId,
    fetchProducts,
    fetchCategories,
    deleteProduct,
    toggleActive,
    setPage,
    setSearch,
    setCategory,
  } = useProductStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timer);
  }, [page, limit, search, categoryId, fetchProducts]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Delete "${name}"?`)) return;

    try {
      await deleteProduct(id);
    } catch {
      // Error is managed by the store.
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div
        className="mb-8 flex flex-wrap items-center
                      justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Products</h1>

          <p className="mt-1 text-slate-500">
            Manage your product catalog and inventory
          </p>
        </div>

        <button
          onClick={() => navigate("/products/add")}
          className="flex items-center gap-2 rounded-xl
                     bg-blue-600 px-5 py-3 font-medium
                     text-white hover:bg-blue-700
                     shadow-sm transition"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Statistics */}
      <div
        className="mb-6 grid grid-cols-1 gap-4
                      md:grid-cols-3"
      >
        <StatCard
          title="Total matching products"
          value={total}
          icon={<Package size={24} />}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Active on this page"
          value={products.filter((p) => p.active).length}
          icon={<CheckCircle size={24} />}
          color="bg-green-50 text-green-600"
        />

        <StatCard
          title="Out of stock on this page"
          value={products.filter((p) => p.stock === 0).length}
          icon={<AlertTriangle size={24} />}
          color="bg-orange-50 text-orange-600"
        />
      </div>

      {/* Error */}
      {error && (
        <div
          className="mb-4 rounded-xl border
                        border-red-200 bg-red-50
                        p-4 text-red-700"
        >
          {error}
        </div>
      )}

      <div
        className="overflow-hidden rounded-2xl
                      border border-slate-200
                      bg-white shadow-sm"
      >
        {/* Search and filters */}
        <div
          className="flex flex-wrap gap-4 border-b
                        border-slate-200 p-5"
        >
          <div className="relative min-w-60 flex-1">
            <Search
              size={19}
              className="absolute left-3 top-3.5
                         text-slate-400"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border
                         border-slate-300 py-3 pl-10 pr-4
                         outline-none focus:border-blue-500
                         focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={categoryId ?? ""}
            onChange={(e) =>
              setCategory(e.target.value ? Number(e.target.value) : undefined)
            }
            className="rounded-xl border border-slate-300
                       bg-white px-4 py-3 outline-none"
          >
            <option value="">All Categories</option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="flex justify-center p-16">
            <LoaderCircle className="animate-spin text-blue-600" size={32} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Brand</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 transition">
                    <td className="p-4">
                      <div
                        className="font-semibold
                                      text-slate-900"
                      >
                        {product.name}
                      </div>

                      <div
                        className="mt-1 text-xs
                                      text-slate-400"
                      >
                        {product.sku}
                      </div>
                    </td>

                    <td className="p-4">{product.brand}</td>

                    <td className="p-4">
                      {categories.find((c) => c.id === product.categoryId)
                        ?.name ?? product.categoryId}
                    </td>

                    <td className="p-4 font-semibold">
                      {Number(product.price).toFixed(2)}
                    </td>

                    <td className="p-4">
                      <span
                        className={
                          product.stock === 0
                            ? "font-semibold text-red-600"
                            : "text-slate-700"
                        }
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        disabled={saving}
                        onClick={() =>
                          void toggleActive(product).catch(() => {})
                        }
                        className={`rounded-full px-3 py-1
                          text-xs font-semibold
                          disabled:opacity-50
                          ${
                            product.active
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                      >
                        {product.active ? "Active" : "Inactive"}
                      </button>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          title="Edit product"
                          onClick={() =>
                            navigate(`/products/${product.id}/edit`)
                          }
                          className="rounded-lg bg-blue-50
                                     p-2 text-blue-600
                                     hover:bg-blue-100"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Delete product"
                          disabled={saving}
                          onClick={() => handleDelete(product.id, product.name)}
                          className="rounded-lg bg-red-50
                                     p-2 text-red-600
                                     hover:bg-red-100
                                     disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {products.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="p-12 text-center
                                 text-slate-400"
                    >
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        <div
          className="flex flex-wrap items-center
                        justify-between gap-3 border-t
                        border-slate-200 p-5"
        >
          <p className="text-sm text-slate-500">
            {total} products — Page {page} of {totalPages}
          </p>

          <div className="flex items-center gap-3">
            <button
              disabled={page <= 1 || loading || saving}
              onClick={() => setPage(page - 1)}
              className="rounded-lg border border-slate-200
                         p-2 hover:bg-slate-100
                         disabled:opacity-40"
            >
              <ChevronLeft size={20} />
            </button>

            <span
              className="rounded-lg bg-blue-600
                             px-4 py-2 text-white"
            >
              {page}
            </span>

            <button
              disabled={page >= totalPages || loading || saving}
              onClick={() => setPage(page + 1)}
              className="rounded-lg border border-slate-200
                         p-2 hover:bg-slate-100
                         disabled:opacity-40"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <div
      className="flex items-center gap-4 rounded-2xl
                    border border-slate-200 bg-white
                    p-5 shadow-sm"
    >
      <div className={`rounded-xl p-3 ${color}`}>{icon}</div>

      <div>
        <p className="text-sm text-slate-500">{title}</p>

        <h2 className="text-2xl font-bold text-slate-900">{value}</h2>
      </div>
    </div>
  );
}
