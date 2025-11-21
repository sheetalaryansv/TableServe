import React, { useState, useMemo, useEffect } from "react";
import api from "../api"
import {
    MapPin,
    Clock,
    Activity,
    Loader,
    Coffee,
    DollarSign,
} from "lucide-react";


const OrderManagementPage = ({ resId }) => {
    const [orders, setOrders] = useState([]);
    const [activeFilter, setActiveFilter] = useState("All Orders");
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



    const filteredOrders = useMemo(() => {
        if (activeFilter === "All Orders") return orders;
        return orders.filter((order) => order.status === activeFilter);
    }, [orders, activeFilter]);

    const statusCounts = useMemo(() => {
        return orders.reduce((acc, order) => {
            acc[order.status] = (acc[order.status] || 0) + 1;
            return acc;
        }, {});
    }, [orders]);

    const totalRevenue = useMemo(() =>
        orders
            .filter(o => o.status === 'Completed' || o.status === 'Served')
            .reduce((sum, order) => sum + order.total, 0)
            .toFixed(2),
        [orders]
    );

    const filters = ["All Orders", "pending", "preparing", "served", "completed", "cancelled"];

    return (
        <div className="bg-[#0e0e0e] text-white min-h-screen p-8 font-sans">
            <header className="mb-8">
                <h1 className="text-3xl font-bold dancingScript text-[#D4AF37]">Order Management</h1>
                <p className="text-gray-400">Monitor and manage all restaurant orders in real-time.</p>
            </header>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <SummaryCard title="Active Orders" value={statusCounts.preparing || 0} icon={<Activity />} />
                <SummaryCard title="Pending" value={statusCounts.pending || 0} icon={<Loader />} />
                <SummaryCard title="Preparing" value={statusCounts.preparing || 0} icon={<Coffee />} />
                <SummaryCard title="Revenue Today" value={`$${totalRevenue}`} icon={<DollarSign />} />
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 mb-6  pb-2">
                {filters.map(filter => (
                    <button key={filter} onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeFilter === filter
                            ? "bg-[#D4AF37] text-black"
                            : "bg-[#1b1b1b] text-gray-300 hover:bg-gray-800"
                            }`}
                    >
                        {filter}
                        <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${activeFilter === filter ? 'bg-black/20' : 'bg-gray-700'}`}>
                            {filter === 'All Orders' ? orders.length : (statusCounts[filter] || 0)}
                        </span>
                    </button>
                ))}
            </div>

            {/* Order Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...filteredOrders].reverse().map((order, index) => {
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
    );
};

// A small component for the summary cards at the top
const SummaryCard = ({ title, value, icon }) => (
    <div className="bg-[#1b1b1b] p-5 rounded-2xl flex flex-col justify-between
    transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_15px_2px_rgba(212,175,55,0.5)]">
        <div className="flex justify-between items-center text-gray-400">
            <span>{title}</span>
            {icon}
        </div>
        <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
);


export default OrderManagementPage;