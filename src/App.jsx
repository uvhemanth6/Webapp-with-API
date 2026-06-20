import { useState, useEffect } from "react";
import api from "./api";
import Users from "./pages/Users";
import Products from "./pages/Products";
import Orders from "./pages/Orders";

function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    usersCount: 0,
    productsCount: 0,
    ordersCount: 0,
    revenue: 0,
    loading: false,
  });

  const fetchDashboardStats = async () => {
    setStats((prev) => ({ ...prev, loading: true }));
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        api.get("/users").catch(() => ({ data: { data: [] } })),
        api.get("/products").catch(() => ({ data: { data: [] } })),
        api.get("/orders").catch(() => ({ data: { data: [] } })),
      ]);

      const usersList = usersRes.data.data || usersRes.data || [];
      const productsList = productsRes.data.data || productsRes.data || [];
      const ordersList = ordersRes.data.data || ordersRes.data || [];

      const totalRevenue = ordersList
        .filter((order) => order.status !== "cancelled")
        .reduce((sum, order) => sum + (order.totalAmount || 0), 0);

      setStats({
        usersCount: usersList.length,
        productsCount: productsList.length,
        ordersCount: ordersList.length,
        revenue: totalRevenue,
        loading: false,
      });
    } catch (err) {
      console.error("Error loading dashboard stats:", err);
      setStats((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    if (page === "dashboard") {
      fetchDashboardStats();
    }
  }, [page]);

  return (
    <div className="min-h-screen bg-[#070b13] flex text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0c1220]/95 backdrop-blur-md border-r border-slate-900 transform transition-transform duration-300 md:translate-x-0 md:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center px-6 border-b border-slate-900 gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">
            A
          </div>
          <div>
            <span className="font-extrabold text-white text-base tracking-tight">Apex Admin</span>
            <span className="block text-[10px] text-sky-400 font-semibold uppercase tracking-wider">Store Console</span>
          </div>
        </div>

        <nav className="p-4 space-y-1.5">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Main Menu</div>
          
          <button
            onClick={() => { setPage("dashboard"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              page === "dashboard"
                ? "bg-slate-800/60 text-white border-l-2 border-sky-500"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
            </svg>
            Overview Dashboard
          </button>

          <button
            onClick={() => { setPage("users"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              page === "users"
                ? "bg-slate-800/60 text-white border-l-2 border-sky-500"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Customers / Users
          </button>

          <button
            onClick={() => { setPage("products"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              page === "products"
                ? "bg-slate-800/60 text-white border-l-2 border-sky-500"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Products Inventory
          </button>

          <button
            onClick={() => { setPage("orders"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
              page === "orders"
                ? "bg-slate-800/60 text-white border-l-2 border-sky-500"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Sales Orders
          </button>
        </nav>

        <div className="absolute bottom-4 left-4 right-4 bg-slate-900/40 border border-slate-900/80 rounded-lg p-3 text-center">
          <div className="text-xs text-slate-400 font-medium">Local Server Status</div>
          <div className="flex items-center justify-center gap-1.5 mt-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-emerald-400">Connected</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Header */}
        <header className="h-16 bg-[#0c1220]/40 backdrop-blur-md border-b border-slate-900 flex items-center justify-between px-6 z-40">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 md:hidden cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h2 className="text-sm font-semibold text-slate-300 capitalize">
              {page === "dashboard" ? "Console Overview" : `${page} Panel`}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <span className="block text-xs font-semibold text-white">Venkata Hemanth</span>
              <span className="block text-[10px] text-slate-400">Console Admin</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-sky-500/10">
              VH
            </div>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          {page === "dashboard" && (
            <div className="space-y-8">
              {/* Welcome Header */}
              <div>
                <h1 className="text-3xl font-extrabold text-white tracking-tight">System Overview</h1>
                <p className="text-slate-400 mt-1">Realtime inventory metrics, order fulfillment updates, and statistics.</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Customers Stat Card */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-900 rounded-xl p-5 shadow-xl hover:border-slate-800/80 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Customers</span>
                      <span className="block text-3xl font-bold text-white mt-2">
                        {stats.loading ? "..." : stats.usersCount}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-xs text-sky-400 mt-4 font-semibold flex items-center gap-1">
                    <span>Active accounts in DB</span>
                  </div>
                </div>

                {/* Products Stat Card */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-900 rounded-xl p-5 shadow-xl hover:border-slate-800/80 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Products Catalog</span>
                      <span className="block text-3xl font-bold text-white mt-2">
                        {stats.loading ? "..." : stats.productsCount}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-xs text-emerald-400 mt-4 font-semibold">
                    <span>Manage stock directory</span>
                  </div>
                </div>

                {/* Orders Stat Card */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-900 rounded-xl p-5 shadow-xl hover:border-slate-800/80 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Sales Orders</span>
                      <span className="block text-3xl font-bold text-white mt-2">
                        {stats.loading ? "..." : stats.ordersCount}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-xs text-purple-400 mt-4 font-semibold">
                    <span>Fulfillment management</span>
                  </div>
                </div>

                {/* Revenue Stat Card */}
                <div className="bg-slate-900/60 backdrop-blur-md border border-slate-900 rounded-xl p-5 shadow-xl hover:border-slate-800/80 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Revenue Gained</span>
                      <span className="block text-3xl font-bold text-white mt-2">
                        {stats.loading ? "..." : `$${stats.revenue.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-xs text-amber-400 mt-4 font-semibold">
                    <span>Excluding cancelled orders</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions & Welcome Box */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-slate-900 p-6 rounded-xl relative overflow-hidden shadow-xl">
                  <div className="relative z-10 space-y-3">
                    <h2 className="text-2xl font-bold text-white">Welcome back, Venkata!</h2>
                    <p className="text-sm text-slate-300 max-w-lg">
                      Here is what is happening in the Placements Training store console today. You have full access to add users, upload inventory stock items, and book sales orders.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        onClick={() => setPage("users")}
                        className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-4.5 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Manage Customers
                      </button>
                      <button
                        onClick={() => setPage("products")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4.5 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Check Inventory
                      </button>
                      <button
                        onClick={() => setPage("orders")}
                        className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4.5 py-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Book Sales Orders
                      </button>
                    </div>
                  </div>
                  {/* Decorative background blur */}
                  <div className="absolute right-0 bottom-0 w-48 h-48 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>
                </div>

                <div className="bg-slate-900/60 border border-slate-900 p-6 rounded-xl shadow-xl flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-white">Active Shortcuts</h3>
                    <p className="text-xs text-slate-400">Quickly navigate the store database management panels.</p>
                  </div>
                  <div className="space-y-2 mt-4">
                    <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-950/60 border border-slate-900 rounded-lg">
                      <span className="text-slate-300">Total Users</span>
                      <span className="font-semibold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{stats.usersCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-950/60 border border-slate-900 rounded-lg">
                      <span className="text-slate-300">Total Products</span>
                      <span className="font-semibold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{stats.productsCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs py-2 px-3 bg-slate-950/60 border border-slate-900 rounded-lg">
                      <span className="text-slate-300">Total Orders Booked</span>
                      <span className="font-semibold text-white bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{stats.ordersCount}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {page === "users" && <Users />}
          {page === "products" && <Products />}
          {page === "orders" && <Orders />}
        </main>
      </div>
    </div>
  );
}

export default App;