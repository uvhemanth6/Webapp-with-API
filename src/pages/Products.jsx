import { useEffect, useState } from "react";
import api from "../api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
  });

  const fetchproducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/products");
      // Backend returns { success: true, data: [...] }
      setProducts(res.data.data || res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to fetch products. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchproducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const createProduct = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity || !form.description || !form.category) {
      alert("Name, Description, Category, Price, and Quantity are required!");
      return;
    }
    setError("");
    try {
      const payload = {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        quantity: Number(form.quantity),
        category: form.category,
      };
      await api.post("/products", payload);
      setForm({
        name: "",
        description: "",
        price: "",
        quantity: "",
        category: "",
      });
      fetchproducts();
    } catch (err) {
      console.error("Error creating product:", err);
      setError(err.response?.data?.message || err.response?.data?.error || err.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    setError("");
    try {
      await api.delete(`/products/${id}`);
      fetchproducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Failed to delete product.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Products Catalog</h1>
          <p className="text-slate-400 mt-1">Manage ecommerce stock, prices, categories, and inventory counts.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg text-sm text-slate-300 self-start md:self-auto">
          Total Products: <span className="font-semibold text-emerald-400">{products.length}</span>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Product Registration Form Card */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl p-6 shadow-xl shadow-slate-950/20 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Add New Product</h2>
            <p className="text-xs text-slate-400 mt-1">Create a new item in the ecommerce stock directory.</p>
          </div>

          <form onSubmit={createProduct} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="Wireless Mouse"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</label>
              <input
                type="text"
                name="category"
                placeholder="Electronics"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Price ($)</label>
                <input
                  type="number"
                  name="price"
                  placeholder="29.99"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  placeholder="100"
                  value={form.quantity}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Description</label>
              <textarea
                name="description"
                placeholder="Describe the product details..."
                value={form.description}
                onChange={handleChange}
                rows="3"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg py-2.5 text-sm transition-colors shadow-lg shadow-emerald-600/20 active:scale-[0.98] transform duration-100 cursor-pointer"
            >
              Add Product to Catalog
            </button>
          </form>
        </div>

        {/* Products Table/List Card */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden shadow-xl shadow-slate-950/20">
          <div className="px-6 py-4 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white">Stock Catalog</h2>
            <p className="text-xs text-slate-400 mt-1">Review existing products, details, pricing and current stock levels.</p>
          </div>

          {loading && products.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <svg className="animate-spin h-8 w-8 mx-auto text-emerald-500 mb-3" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Loading products...
            </div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <svg className="w-12 h-12 mx-auto text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              No products found in directory. Use the form to add a product.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/40 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-800">
                    <th className="px-6 py-4">Product Info</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">In Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-white text-sm">{product.name}</div>
                          {product.description && (
                            <div className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-sm" title={product.description}>
                              {product.description}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded text-xs font-medium text-slate-300">
                          {product.category || "General"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-300 text-sm font-semibold text-emerald-400">
                        ${Number(product.price).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-slate-300 text-sm">
                        {product.quantity > 10 ? (
                          <span className="text-slate-300 font-medium">{product.quantity} units</span>
                        ) : product.quantity > 0 ? (
                          <span className="text-amber-400 font-medium">{product.quantity} units (Low Stock)</span>
                        ) : (
                          <span className="text-red-500 font-bold">Out of Stock</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => deleteProduct(product._id)}
                          className="bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 transition-all cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}