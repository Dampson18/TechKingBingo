import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Calendar, ShoppingBag, User, Phone, Clock, MapPin, Package, CheckCircle, Trash2, Loader2, ShieldCheck, MessageSquare, Download } from "lucide-react";
import { cn } from "@/src/lib/utils";

export default function Admin() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<"bookings" | "orders" | "inquiries">("bookings");

  useEffect(() => {
    const token = sessionStorage.getItem("techking-admin-token");
    if (token) {
      setAuthenticated(true);
      loadData(token).catch(() => {
        sessionStorage.removeItem("techking-admin-token");
        setAuthenticated(false);
      });
    }
  }, []);

  const login = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setLoginError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!response.ok) throw new Error("Incorrect password");
      const { token } = await response.json();
      await loadData(token);
      sessionStorage.setItem("techking-admin-token", token);
      setAuthenticated(true);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "Unable to log in");
    } finally {
      setLoading(false);
    }
  };

  const loadData = async (token: string) => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [bRes, oRes, iRes] = await Promise.all([
        fetch("/api/bookings", { headers }),
        fetch("/api/orders", { headers }),
        fetch("/api/inquiries", { headers }),
      ]);
      if (![bRes, oRes, iRes].every((response) => response.ok)) {
        throw new Error("Could not load admin records. Check your database configuration and sign in again.");
      }
      setBookings(await bRes.json());
      setOrders(await oRes.json());
      setInquiries(await iRes.json());
    } finally {
      setLoading(false);
    }
  };

  const exportCsv = async () => {
    const token = sessionStorage.getItem("techking-admin-token");
    if (!token) return;
    const response = await fetch("/api/admin/export", { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) return;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "techking-admin-export.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const logout = () => {
    sessionStorage.removeItem("techking-admin-token");
    setAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="bg-beige/20 min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-3xl shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-serif font-bold mb-4 text-center">Admin Login</h2>
          {loginError && <p className="text-red-500 text-sm mb-4 text-center">{loginError}</p>}
          <form onSubmit={login} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-dark/70 mb-1">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3 rounded-xl border border-primary/10 focus:ring-2 focus:ring-primary/50 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white rounded-xl px-5 py-3 font-bold transition-all hover:bg-primary/90 flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5 animate-spin" />
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-beige/20 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-primary p-3 rounded-2xl">
              <ShieldCheck className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-serif font-bold text-dark">Agency Dashboard</h1>
              <p className="text-dark/60 text-sm">Manage active client requests and digital service orders.</p>
            </div>
          </div>
          
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-primary/5">
            <button
              onClick={() => setActiveTab("bookings")}
              className={cn(
                "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === "bookings" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-dark/40 hover:text-primary"
              )}
            >
              <Calendar className="w-4 h-4" />
              Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={cn(
                "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === "orders" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-dark/40 hover:text-primary"
              )}
            >
              <ShoppingBag className="w-4 h-4" />
              Orders ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab("inquiries")}
              className={cn(
                "px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                activeTab === "inquiries" ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-dark/40 hover:text-primary"
              )}
            >
              <MessageSquare className="w-4 h-4" />
              Inquiries ({inquiries.length})
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="ml-2 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-primary hover:bg-primary/5"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button type="button" onClick={logout} className="rounded-xl px-4 py-3 text-sm font-bold text-dark/50 hover:bg-dark/5">
              Log out
            </button>
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {activeTab === "bookings" && (
            bookings.length === 0 ? (
              <div className="bg-white p-20 rounded-[40px] text-center border border-primary/5">
                <Calendar className="w-16 h-16 text-dark/10 mx-auto mb-4" />
                <p className="text-dark/40 font-medium">No bookings yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookings.map((booking) => (
                  <div key={booking.id} className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="bg-primary/10 p-3 rounded-xl text-primary"><Calendar className="w-6 h-6" /></div>
                      <span className="text-[10px] font-bold text-dark/30 uppercase tracking-widest">{new Date(booking.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold mb-1">{booking.service}</h3>
                      <div className="flex items-center gap-2 text-primary font-bold text-sm"><Clock className="w-4 h-4" />{booking.date} at {booking.time}</div>
                    </div>
                    <div className="pt-6 border-t border-primary/5 space-y-3">
                      <div className="flex items-center gap-3 text-sm"><User className="w-4 h-4 text-dark/40" /><span className="font-medium">{booking.name}</span></div>
                      <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-dark/40" /><span className="font-medium">{booking.phone}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {activeTab === "orders" && (
            orders.length === 0 ? (
              <div className="bg-white p-20 rounded-[40px] text-center border border-primary/5">
                <ShoppingBag className="w-16 h-16 text-dark/10 mx-auto mb-4" />
                <p className="text-dark/40 font-medium">No orders yet.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white p-8 rounded-3xl shadow-sm border border-primary/5 flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/3 space-y-6">
                      <div className="flex justify-between items-start">
                        <div className="bg-gold/10 p-3 rounded-xl text-gold"><Package className="w-6 h-6" /></div>
                        <span className="text-[10px] font-bold text-dark/30 uppercase tracking-widest">{new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm"><User className="w-4 h-4 text-dark/40" /><span className="font-bold">{order.customer.name}</span></div>
                        <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-dark/40" /><span>{order.customer.phone}</span></div>
                        <div className="flex items-start gap-3 text-sm"><MapPin className="w-4 h-4 text-dark/40 shrink-0 mt-1" /><span className="text-dark/60">{order.customer.address}</span></div>
                      </div>
                    </div>
                    <div className="lg:w-2/3 bg-beige/20 rounded-2xl p-6">
                      <h4 className="text-xs font-bold text-dark/40 uppercase tracking-widest mb-4">Order Items</h4>
                      <div className="space-y-4">
                        {order.items.map((item: any, idx: number) => (
                          <div key={idx} className="flex justify-between items-center text-sm">
                            <span className="font-medium">{item.quantity}x {item.product.name}</span>
                            <span className="font-bold">GHS {item.product.price * item.quantity}</span>
                          </div>
                        ))}
                        <div className="pt-4 border-t border-primary/10 flex justify-between items-center"><span className="font-bold">Total Amount</span><span className="text-xl font-bold text-primary">GHS {order.total}</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {activeTab === "inquiries" && (
            inquiries.length === 0 ? (
              <div className="bg-white p-20 rounded-[40px] text-center border border-primary/5"><MessageSquare className="w-16 h-16 text-dark/10 mx-auto mb-4" /><p className="text-dark/40 font-medium">No inquiries yet.</p></div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {inquiries.map((inquiry) => (
                  <article key={inquiry.id} className="rounded-3xl border border-primary/5 bg-white p-7 shadow-sm">
                    <div className="flex items-start justify-between gap-4"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageSquare className="h-5 w-5" /></div><span className="text-[10px] font-bold uppercase tracking-widest text-dark/30">{new Date(inquiry.createdAt).toLocaleDateString()}</span></div>
                    <h3 className="mt-5 text-xl font-serif font-bold text-dark">{inquiry.name}</h3>
                    <div className="mt-3 space-y-2 text-sm text-dark/60"><p>{inquiry.email}</p>{inquiry.phone && <p>{inquiry.phone}</p>}</div>
                    <p className="mt-5 rounded-2xl bg-beige/40 p-4 text-sm leading-relaxed text-dark/70">{inquiry.message}</p>
                    <a href={`mailto:${inquiry.email}?subject=${encodeURIComponent("Re: Your TechKing Bingo inquiry")}`} className="mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">Reply</a>
                  </article>
                ))}
              </div>
            )
          )}
        </motion.div>
      </div>
    </div>
  );
}
