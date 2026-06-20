import { useEffect, useState } from "react";
import api from "../api";

function Orders() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    userId: "",
    productId: "",
    quantity: 1,
  });

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/orders");
      setOrders(res.data.data || res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to fetch orders. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data.data || res.data || []);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products");
      setProducts(res.data.data || res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchProducts();
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const selectedProduct = products.find(
    (product) => product._id === form.productId
  );

  const createOrder = async (e) => {
    e.preventDefault();
    if (!form.userId || !form.productId) {
      alert("Please select both a User and a Product!");
      return;
    }
    if (Number(form.quantity) < 1) {
      alert("Quantity must be at least 1");
      return;
    }
    if (selectedProduct && Number(form.quantity) > selectedProduct.quantity) {
      alert(`Insufficient stock! Only ${selectedProduct.quantity} units are left in stock.`);
      return;
    }

    setError("");
    try {
      const totalAmount = selectedProduct.price * Number(form.quantity);
     
      const payload = {
        userId: form.userId,
        products: [
          {
            productId: form.productId,
            quantity: Number(form.quantity),
            price: selectedProduct.price,
          },
        ],
        totalAmount,
      };

      await api.post("/orders", payload);
      fetchOrders();

      setForm({
        userId: "",
        productId: "",
        quantity: 1,
      });
    } catch (err) {
      console.error("Error creating order:", err);
      setError(err.response?.data?.message || err.response?.data?.error || err.message);
    }
  };

  const updateOrderStatus = async (id, newStatus) => {
    setError("");
    try {
      await api.put(`/orders/${id}`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      console.error("Error updating order status:", err);
      setError(err.response?.data?.message || err.response?.data?.error || err.message);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    setError("");
    try {
      await api.delete(`/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.error("Error deleting order:", err);
      setError(err.response?.data?.message || err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-800 pb-5 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Orders Management</h1>
          <p className="text-slate-400 mt-1">Create customer sales orders, track fulfillment status and manage transactions.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg text-sm text-slate-300 self-start md:self-auto">
          Total Orders: <span className="font-semibold text-purple-400">{orders.length}</span>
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
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl p-6 shadow-xl shadow-slate-950/20 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white">Create New Order</h2>
            <p className="text-xs text-slate-400 mt-1">Select a user, product and quantity to register a transaction.</p>
          </div>

          <form onSubmit={createOrder} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Select Customer</label>
              <select
                name="userId"
                value={form.userId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                required
              >
                <option value="">Choose User...</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id} className="bg-slate-950">
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Select Product</label>
              <select
                name="productId"
                value={form.productId}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                required
              >
                <option value="">Choose Product...</option>
                {products.map((product) => (
                  <option key={product._id} value={product._id} className="bg-slate-950" disabled={product.quantity <= 0}>
                    {product.name} - ${Number(product.price).toFixed(2)} ({product.quantity} in stock)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Quantity</label>
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={form.quantity}
                min="1"
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                required
              />
            </div>

            {selectedProduct && (
              <div className="bg-purple-950/20 border border-purple-900/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Unit Price:</span>
                  <span className="font-semibold text-slate-250">${Number(selectedProduct.price).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-white border-t border-slate-800/80 pt-2 font-bold">
                  <span>Estimated Total:</span>
                  <span className="text-purple-400">${(Number(selectedProduct.price) * Number(form.quantity || 0)).toFixed(2)}</span>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-lg py-2.5 text-sm transition-colors shadow-lg shadow-purple-600/20 active:scale-[0.98] transform duration-100 cursor-pointer"
            >
              Add Order
            </button>
          </form>
        </div>

    
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-xl overflow-hidden shadow-xl shadow-slate-950/20">
          <div className="px-6 py-4 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white">System Orders</h2>
            <p className="text-xs text-slate-400 mt-1">Review active purchases, transaction details, and update status.</p>
          </div>

          {loading && orders.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <svg className="animate-spin h-8 w-8 mx-auto text-purple-500 mb-3" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="p-12 text-center text-slate-400">
              <svg className="w-12 h-12 mx-auto text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              No orders registered yet. Create an order using the form.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/40 text-slate-300 text-xs font-semibold uppercase tracking-wider border-b border-slate-800">
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Products (Qty)</th>
                    <th className="px-6 py-4">Total Amount</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                   {orders.map((order) => {
                    const orderUser = order.userId || order.user || {};
                    const orderProducts = order.products || [];
                    return (
                      <tr key={order._id} className="hover:bg-slate-800/30 transition-colors">

                        <td className="px-6 py-4">
                          <div>
                            <div className="font-semibold text-white text-sm">
                              {orderUser.name || <span className="text-slate-500 italic">Unknown Customer</span>}
                            </div>
                            {orderUser.email && (
                              <div className="text-xs text-slate-400">{orderUser.email}</div>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            {orderProducts.map((p, idx) => {
                              const prodObj = p.productId || p.product || {};
                              return (
                                <div key={idx} className="text-slate-300 text-sm">
                                  <span className="font-medium text-white">{prodObj.name || "Deleted Product"}</span>
                                  <span className="text-xs text-slate-400 ml-1.5">x {p.quantity}</span>
                                </div>
                              );
                            })}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-slate-300 text-sm font-bold text-purple-400">
                          ${Number(order.totalAmount || 0).toFixed(2)}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <select
                              value={order.status}
                              onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                              className={`text-xs px-2.5 py-1 rounded-full font-semibold border focus:outline-none cursor-pointer ${
                                order.status === "delivered"
                                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                  : order.status === "shipped"
                                  ? "bg-sky-500/10 text-sky-400 border-sky-500/20"
                                  : order.status === "confirmed"
                                  ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                                  : order.status === "cancelled"
                                  ? "bg-red-500/10 text-red-400 border-red-500/20"
                                  : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              }`}
                            >
                              <option value="pending" className="bg-slate-950 text-amber-400">Pending</option>
                              <option value="confirmed" className="bg-slate-950 text-indigo-400">Confirmed</option>
                              <option value="shipped" className="bg-slate-950 text-sky-400">Shipped</option>
                              <option value="delivered" className="bg-slate-950 text-emerald-400">Delivered</option>
                              <option value="cancelled" className="bg-slate-950 text-red-400">Cancelled</option>
                            </select>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => deleteOrder(order._id)}
                            className="bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/20 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-400 transition-all cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Orders;