import React, { useState, useEffect } from "react";
import api from "../api"
import { MapPin, Clock, DollarSign ,Loader} from "lucide-react";

// --- Reusable card for stats (User's Code) ---
const StatCard = ({ title, value, change }) => (
  <div
    className="bg-[#111] p-5 rounded-2xl shadow-md flex flex-col justify-between w-[230px] h-[140px]
    transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]"
  >
    <div className="flex justify-between items-start">
      <h4 className="text-gray-400 text-sm">{title}</h4>
    </div>
    <div>
      <h2 className="text-3xl font-bold text-white">{value}</h2>
      <p className="text-green-400 text-xs mt-1">{change}</p>
    </div>
  </div>
);

// --- PerformanceCard (User's Code) ---
const PerformanceCard = () => (
  <div className="bg-[#111] p-8 rounded-xl shadow-md border border-gray-700
    transition-transform duration-300 hover:scale-102 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]">
    <h4 className="text-white font-semibold mb-5">Today's Performance</h4>
    <p className="text-gray-300 text-sm mb-4">Orders Completed: <span className="text-green-400">23</span></p>
    <p className="text-gray-300 text-sm mb-4">Average Prep Time: <span className="text-green-400">18 min</span></p>
    <p className="text-gray-300 text-sm">Customer Satisfaction: <span className="text-green-400">4.8/5</span></p>
  </div>
);

// --- QuickStatsCard (User's Code) ---
const QuickStatsCard = () => (
  <div className="bg-[#111] p-4 rounded-xl shadow-md border border-gray-700
    transition-transform duration-300 hover:scale-102 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]">
    <h4 className="text-white font-semibold mb-5">Quick Stats</h4>
    <p className="text-gray-300 text-sm mb-4">Most Popular Dish: <span className="text-white font-bold">Grilled Salmon</span></p>
    <p className="text-gray-300 text-sm mb-4">Peak Hour: <span className="text-white font-bold">7:30 PM</span></p>
    <p className="text-gray-300 text-sm">Staff On Duty: <span className="text-blue-400 cursor-pointer">8 members</span></p>
  </div>
);


const RestaurantDashboard = ({ name, resId, table }) => {

  const [orders, setOrders] = useState([])
  const [grandTotal, setGrandTotal] = useState()
  const [average, setAverage] = useState()
  const [todayOrder, setTodayOrder] = useState()
  const [loadingOrderId, setLoadingOrderId] = useState(null);

  // fected order from db
  const fetchMenuItem = async () => {
    try {
      const res = await api.get(
        `/users/fetchOrder?restaurantId=${resId}`
      );
      const parsedRestaurant =
        typeof res.data.data === "string"
          ? JSON.parse(res.data.data)
          : res.data.data;
      setOrders(parsedRestaurant);

    } catch (error) {
      console.error("Error fetching restaurant data:", error);
    }
  };

  useEffect(() => {
    fetchMenuItem();
  }, [resId]);

  //on button click
  const orderHandler = () => {
    fetchMenuItem();
  };

  // calculate total amount
  function calculateTotalAmount(orders) {
    const total = orders.reduce((sum, item) => {
      const amount = parseFloat(item.totalAmount) || 0;
      return sum + amount;
    }, 0);
    return total;
  }

  // counting today order
  function countTodayOrders(orders) {
    if (!Array.isArray(orders)) return 0;
    const today = new Date().toISOString().split("T")[0]; // "YYYY-MM-DD"

    const count = orders.filter(order => {
      if (!order.createdAt) return false; // skip if no createdAt
      const orderDate = new Date(order.createdAt).toISOString().split("T")[0];
      return orderDate === today;
    }).length;

    return count;
  }

  // asining all values
  useEffect(() => {
    if (orders.length > 0) {
      const total = calculateTotalAmount(orders);
      setGrandTotal(parseFloat(total.toFixed(2)));
      const avg = total / orders.length
      setAverage(parseFloat(avg.toFixed(2)))
      const td = countTodayOrders(orders);
      setTodayOrder(td)
    }
  }, [orders]);

  // for update staus
  const updateStatus = async (id, status) => {
    try {
      setLoadingOrderId(id);
      const res = await api.get(`/users/updateOrderStatus`, {
        params: { orderId: id, status },
      });

      orderHandler()
    } catch (err) {
      console.error("Cannot update availability:", err);
    } finally {
      setLoadingOrderId(null);
    }
  };



  return (
    <div className="flex-1 bg-black min-h-screen p-8 text-white overflow-y-auto">
      {/* Header */}
      <h1 className="text-4xl font-bold text-[#D4AF37] dancingScript uppercase">{name} Dashboard</h1>
      <p className="text-gray-400 mb-6">
        Welcome back! Here’s what’s happening at your restaurant today.
      </p>

      {/* Top Stats */}
      <div className="flex flex-wrap gap-6 mb-8">
        <StatCard title="Total Revenue" value={grandTotal} change="Overall sales" />
        <StatCard title="Orders Today" value={todayOrder} change="Overall orders of today" />
        <StatCard title="Active Tables" value={table} change="100% capacity" />
        <StatCard title="Average Order" value={average} change="Average sales amount" />
      </div>

      {/* Recent Orders */}
      <div className="bg-[#111] p-6 rounded-xl shadow-md border border-gray-700 mb-8 
      transition-transform duration-300 hover:scale-102 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]">
        <h2 className="text-2xl font-semibold ">Recent Orders</h2>
        <p className="text-gray-400 mb-6">Live view of incoming and active orders</p>

        <div className="flex flex-wrap gap-6">
          {/* Cards */}
          {[...orders].reverse().slice(0, 3).map((order, index) => {
            const statusInfo = {
              pending: { color: "bg-yellow-500/20 text-yellow-400", actionText: "Start Preparing" },
              preparing: { color: "bg-blue-500/20 text-blue-400", actionText: "Mark Ready" },
              ready: { color: "bg-green-500/20 text-green-400", actionText: "Serve Order" },
              completed: { color: "bg-gray-700 text-gray-400", actionText: "Completed" },
            };

            return (
              <div
                key={index}
                className="bg-[#1b1b1b] border border-gray-800 p-5 rounded-2xl text-white flex flex-col"
              >
                {/* Top Section */}
                <div className="flex justify-between items-center mb-3 gap-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-[#D4AF37]" size={16} />
                    <h2 className="text-lg font-semibold">Table {order.table}</h2>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusInfo[order?.status]?.color
                        }`}
                    >
                      {order?.status}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-400 text-xs gap-1">
                    <Clock size={12} />
                    {(() => {
                      const createdAt = new Date(order?.createdAt);
                      const now = new Date();
                      const diffMs = now - createdAt;
                      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
                      const diffMinutes = Math.floor(
                        (diffMs % (1000 * 60 * 60)) / (1000 * 60)
                      );
                      return `${diffHours}h ${diffMinutes}m`;
                    })()}{" "}
                    ago
                  </div>
                </div>

                {/* Items */}
                <div className="mb-4 text-sm flex-grow">
                  {order?.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-gray-300">
                      <span>
                        {item.menuItem}: ₹{item.price.toFixed(2)}
                      </span>
                      <span>x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center border-t border-gray-800 pt-3">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    <DollarSign size={14} />
                    <span className="text-sm font-semibold text-white">Total</span>
                  </div>
                  <span className="text-[#D4AF37] font-bold text-lg">
                    ₹{order?.totalAmount.toFixed(2)}
                  </span>
                </div>

                {/* Action Button */}
                {order?.status !== "completed" && (
                  <button
                    onClick={() => updateStatus(order?._id, order?.status)}
                    disabled={loadingOrderId === order?._id}
                    className={`mt-4 w-full font-semibold py-2 rounded-lg transition-transform duration-300 
                                    ${loadingOrderId === order?._id
                        ? "bg-gray-500 text-white cursor-not-allowed"
                        : "bg-[#D4AF37] text-black hover:scale-105 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.4)]"
                      }`}
                  >
                    {loadingOrderId === order?._id ? (
                      <div className="flex items-center justify-center gap-2">
                        <Loader className="animate-spin" size={16} />
                        <span>Updating...</span>
                      </div>
                    ) : order?.status === "pending" ? (
                      "Start Preparing"
                    ) : order?.status === "preparing" ? (
                      "Mark as Served"
                    ) : order?.status === "served" ? (
                      "Mark as Completed"
                    ) : (
                      ""
                    )}
                  </button>
                )}
              </div>
            );
          })}

        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PerformanceCard />
        <QuickStatsCard />
      </div>
    </div>
  );
};

export default RestaurantDashboard;