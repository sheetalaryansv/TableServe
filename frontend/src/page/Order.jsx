import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import api from "../api";
import NotFound from './NotFound';

export default function Order() {

    const [paymentDetails, setPaymentDetails] = useState(null);
    const { name } = useParams();
    const [fetchedUser, setFetchedUser] = useState(null);
    const [restaurantMenu, setRestaurantMenu] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [notification, setNotification] = useState('');


    // geting restaurant data by using username
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const res = await api.get(`/users/getRestaurantByUsername?username=${name}`);
                const parsedUser =
                    typeof res.data.data === "string"
                        ? JSON.parse(res.data.data)
                        : res.data.data;
                setFetchedUser(parsedUser);
            } catch (error) {
                console.error("Error fetching user data:", error);
                setFetchedUser(undefined);
            }
        };
        fetchUserData();
    }, [name]);

    // geting menu items using restaurant id
    const fetchMenuItem = async () => {
        if (!fetchedUser?._id) return;
        try {
            const res = await api.get(
                `/users/getMenuItemsByRestaurantId?restaurantId=${fetchedUser._id}`
            );
            const menuData = res.data.data || [];
            const parsedRestaurant =
                typeof menuData === "string"
                    ? JSON.parse(menuData)
                    : menuData;
            setRestaurantMenu(Array.isArray(parsedRestaurant) ? parsedRestaurant : []);
        } catch (error) {
            console.error("Error fetching restaurant data:", error);
            setRestaurantMenu([]);
        }
    };

    useEffect(() => {
        fetchMenuItem();
    }, [fetchedUser?._id]);

    // list of categories
    const categories = ['All', 'Main Course', 'Appetizer', 'Vegetarian', 'Dessert', 'Beverages', 'Non Vegetarian'];

    // --- SVG ICONS ---
    const SearchIcon = () => (<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>);
    const CartIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>);
    const CloseIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>);


    // filter out the menu item accourding to the catgories
    const CategoryFilters = ({ selectedCategory, setSelectedCategory }) => (
        <nav className="sticky top-21 z-20 bg-black py-4">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex space-x-2 sm:space-x-4 overflow-x-auto pb-2 -mb-2">
                    {categories.map(category => (
                        <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-lg transition whitespace-nowrap ${selectedCategory === category ? 'bg-[#D4AF37] text-black' : 'bg-[#111] text-white hover:bg-[#2c2c2c]'}`}>
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );

    // Menu Items card
    const MenuItemCard = ({ item, onAddToCart }) => (
        <div className={`bg-[#111] rounded-xl overflow-hidden shadow-lg flex flex-col h-full transform hover:scale-105 transition-transform duration-300 ${!item.available ? 'opacity-50' : ''}`}>
            <div className="relative">
                <img className="w-full h-48 object-cover" src={item.image} alt={item.name} />
                <span className="absolute top-3 left-3 bg-black bg-opacity-70 text-white text-xs font-semibold px-2 py-1 rounded-full">{item.category}</span>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                <p className="text-gray-400 text-sm flex-grow mb-4">{item.discription}</p>
                <div className="flex justify-between items-center mt-auto">
                    <p className="text-2xl font-bold text-white">₹{item.price.toFixed(2)}</p>
                    <button
                        onClick={() => onAddToCart(item)}
                        // FIX: Button is disabled if item is not available
                        disabled={!item.available}
                        className="bg-[#D4AF37] text-black font-bold py-2 px-4 rounded-lg flex items-center space-x-2 transition disabled:bg-gray-500 disabled:cursor-not-allowed hover:bg-[#d3a610]"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"></path></svg>
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );

    // item added in cart
    const CartItem = ({ item, onUpdateQuantity, onRemoveItem }) => (
        <div className="flex items-center justify-between py-4 border-b border-gray-400">
            <div className="flex items-center space-x-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                <div>
                    <p className="font-semibold text-white">{item.name}</p>
                    <div className="flex items-center mt-2 space-x-3">
                        <button onClick={() => onUpdateQuantity(item._id, item.quantity - 1)} className="text-gray-400 bg-[#2c2c2c] w-6 h-6 rounded-full flex items-center justify-center">-</button>
                        <span className="font-bold text-white">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item._id, item.quantity + 1)} className="text-gray-400 bg-[#2c2c2c] w-6 h-6 rounded-full flex items-center justify-center">+</button>
                    </div>
                </div>
            </div>
            <div className="text-right">
                <p className="font-semibold text-white">₹{(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => onRemoveItem(item._id)} className="text-red-500 hover:text-red-400 mt-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd"></path></svg>
                </button>
            </div>
        </div>
    );

    // cart sidebar component
    const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout, total }) => {
        if (!isOpen) return null;
        return (
            <div className="fixed inset-0 bg-[#0000006b] z-40" onClick={onClose}>
                <aside className="fixed top-0 right-0 w-full max-w-md h-full bg-[#111] text-white shadow-xl transform transition-transform duration-300 ease-in-out" onClick={e => e.stopPropagation()} style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}>
                    <div className="flex flex-col h-full">
                        <header className="flex items-center justify-between p-6 border-b border-gray-400">
                            <h2 className="text-xl font-bold flex items-center"><CartIcon /><span className="ml-2">Your Order</span><span className="ml-2 bg-[#D4AF37] text-black text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">{cartItems.length}</span></h2>
                            <button onClick={onClose} className="p-1 rounded-full hover:bg-[#2c2c2c]"><CloseIcon /></button>
                        </header>
                        <main className="flex-grow p-6 overflow-y-auto">
                            {cartItems.length === 0 ? (
                                <p className="text-gray-400 text-center mt-10">Your cart is empty.</p>
                            ) : (
                                cartItems.map(item => (
                                    // FIX: Use item._id for the key
                                    <CartItem key={item._id} item={item} onUpdateQuantity={onUpdateQuantity} onRemoveItem={onRemoveItem} />
                                ))
                            )}
                            {cartItems.length > 0 && <input type="text" placeholder="Special request..." className="w-full bg-[#2c2c2c] text-white rounded-lg py-2 px-4 mt-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]" />}
                        </main>
                        {cartItems.length > 0 && (
                            <footer className="p-6 border-t border-gray-400">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-semibold">Total</span>
                                    <span className="text-2xl font-bold">₹{total.toFixed(2)}</span>
                                </div>
                                <button onClick={onCheckout} className="w-full bg-[#D4AF37] text-black font-bold py-3 rounded-lg hover:bg-[#d3a610] transition text-lg">Proceed to Checkout</button>
                            </footer>
                        )}
                    </div>
                </aside>
            </div>
        );
    };

    // final checkout page 
    const CheckoutModal = ({ isOpen, onClose, total, onPlaceOrder }) => {
        const [name, setName] = useState('');
        const [contact, setContact] = useState('');
        const [table, setTable] = useState('');
        const [loading, setLoading] = useState(false);

        if (!isOpen) return null;

        const loadRazorpay = () => {
            return new Promise((resolve) => {
                const script = document.createElement("script");
                script.src = "https://checkout.razorpay.com/v1/checkout.js";
                script.onload = () => resolve(true);
                script.onerror = () => resolve(false);
                document.body.appendChild(script);
            });
        };

        const handleSubmit = async (e) => {
            e.preventDefault();
            setName('');
            setContact('');
            setTable('');
            setLoading(true);

            try {
                // Step 1: Create order on backend
                const res = await api.post("/users/orders", {
                    amount: total.toFixed(2) * 100, // Razorpay uses paise (so ₹1 = 100)
                    currency: "INR",
                });

                const orderData = res.data;

                // Step 2: Load Razorpay script
                const loaded = await loadRazorpay();
                if (!loaded) {
                    alert("Failed to load Razorpay SDK");
                    setLoading(false);
                    return;
                }

                // Step 3: Configure Razorpay options
                const options = {
                    key: "rzp_test_RThKv3XRmlKJ5X", // frontend key
                    amount: orderData.amount,
                    currency: orderData.currency,
                    name: fetchedUser?.name, // customize this
                    description: "Test Transaction",
                    order_id: orderData.order_id,
                    handler: async function (response) {
                        const paymentId = response.razorpay_payment_id;

                        try {
                            


                            // ✅ Step 2: Prepare order data for backend
                            const orderPayload = {
                                customerName: name,
                                customerContact: contact,
                                table: table,
                                specialRequest: "", // optional — you can collect this from cart sidebar if needed
                                items: cartItems.map(item => ({
                                    menuItem: item.name,
                                    quantity: item.quantity,
                                    price: item.price,
                                })),
                                paymentId: paymentId,
                                totalAmount: total,
                            };

                            // ✅ Step 3: Send order data to backend (use restaurantId from fetchedUser)
                            const orderRes = await api.post(
                                `/users/addOrder?restaurantId=${fetchedUser._id}`,
                                orderPayload
                            );
                            const orderData = orderRes.data.order;                                                      
                            setPaymentDetails({
                                paymentId: orderData.paymentId,
                                customerName: orderData.customerName,
                                customerContact: orderData.customerContact,
                                items: orderData.items.map(item => ({
                                    menuItem: item.menuItem,
                                    quantity: item.quantity,
                                    price: item.price,
                                })),
                                totalAmount: orderData.totalAmount,
                            });
                            onPlaceOrder({ name, contact, table, total });
                        } catch (err) {
                            console.error("❌ Error completing order:", err);
                            alert("Order could not be saved. Please contact support.");
                        }
                    },

                    theme: { color: "#D4AF37" },
                };

                // Step 5: Open Razorpay payment popup
                const rzp1 = new window.Razorpay(options);
                rzp1.open();

                setLoading(false);
            } catch (error) {
                console.error("Error creating order:", error);
                alert("Something went wrong while creating the order");
                setLoading(false);
            }
        };

        return (
            <div className="fixed inset-0 bg-[#0000006b] z-50 flex items-center justify-center p-4">
                <div className="bg-[#111] text-white rounded-xl shadow-2xl w-full max-w-md p-8" onClick={e => e.stopPropagation()}>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Complete Your Order</h2>
                        <button onClick={onClose} className="p-1 rounded-full hover:bg-[#2c2c2c]">
                            <CloseIcon />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-[#2c2c2c] text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                                placeholder="Enter your name"
                                required
                            />
                        </div>
                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="contact">Contact Number</label>
                            <input
                                type="tel"
                                id="contact"
                                value={contact}
                                onChange={(e) => setContact(e.target.value)}
                                className="w-full bg-[#2c2c2c] text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                                placeholder="Enter your contact number"
                                required
                            />
                        </div>
                        <div className="mb-8">
                            <label className="block text-sm font-medium text-gray-300 mb-2" htmlFor="contact">Table Number</label>
                            <input
                                type="number"
                                id="table"
                                value={table}
                                onChange={(e) => setTable(e.target.value)}
                                className="w-full bg-[#2c2c2c] text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                                placeholder="Enter your Table number"
                                required
                            />
                        </div>
                        <div className="border-t border-gray-400 pt-6">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-lg font-semibold">Total Amount</span>
                                <span className="text-3xl font-bold text-[#D4AF37]">${total.toFixed(2)}</span>
                            </div>
                            <button

                                type="submit"
                                className="w-full bg-[#D4AF37] text-black font-bold py-3 rounded-lg hover:bg-[#d3a610]  transition text-lg"
                            >
                                {loading ? "Processing..." : "Place Order"}
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        );
    };

    //popup toast
    const ToastNotification = ({ message, isVisible, onHide }) => {
        useEffect(() => {
            if (isVisible) {
                const timer = setTimeout(() => {
                    onHide();
                }, 3000);
                return () => clearTimeout(timer);
            }
        }, [isVisible, onHide]);

        return (
            <div className={`fixed bottom-5 right-5 bg-green-500 text-white py-3 px-6 rounded-lg shadow-lg transition-transform duration-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {message}
            </div>
        );
    };

    // filter out the avilable items in menu
    const filteredMenuItems = useMemo(() => {
        if (!Array.isArray(restaurantMenu)) return [];
        return restaurantMenu
            .filter(item => item.available)
            .filter(item => selectedCategory === 'All' || item.category === selectedCategory)
            .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [restaurantMenu, selectedCategory, searchQuery]);

    // totaling the cart value
    const cartTotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);

    // countithe cart items 
    const cartItemCount = useMemo(() => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    }, [cartItems]);

    // add to cart function
    const handleAddToCart = (itemToAdd) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item._id === itemToAdd._id);
            if (existingItem) {
                return prevItems.map(item =>
                    item._id === itemToAdd._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...itemToAdd, quantity: 1 }];
        });
        setNotification(`${itemToAdd.name} added to cart!`);
    };

    // update quantity of item in cart
    const handleUpdateQuantity = (itemId, quantity) => {
        if (quantity < 1) {
            handleRemoveItem(itemId);
            return;
        }
        setCartItems(prevItems =>
            prevItems.map(item => (item._id === itemId ? { ...item, quantity } : item))
        );
    };

    // remove the item from cart
    const handleRemoveItem = (itemId) => {
        setCartItems(prevItems => prevItems.filter(item => item._id !== itemId));
    };

    // checkout
    const handleCheckout = () => {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
    };

    //toast handler
    const handlePlaceOrder = (orderDetails) => {
        setIsCheckoutOpen(false);
        setCartItems([]);
        setNotification('Your order has been placed successfully!');
    };

    // ✅ Payment Receipt Popup Modal
    const PaymentDetailsModal = ({ paymentDetails, onClose }) => {
        if (!paymentDetails) return null;
        
        const handlePrint = () => {
            window.print();
        };

        return (
            <div className="fixed inset-0 bg-[#000000a0] z-50 flex items-center justify-center p-4">
                <div className="bg-[#111] text-white rounded-xl shadow-2xl w-full max-w-md p-8 relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-1 rounded-full hover:bg-[#2c2c2c]"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>

                    <h2 className="text-2xl font-bold mb-4 text-center text-[#D4AF37]">
                        Payment Successful
                    </h2>
                     {/* ✅ Payment Summary */}
                    <div className="space-y-2 text-sm mb-4 border-b border-gray-600 pb-4 print:border-gray-300">
                        
                        <p>
                            <span className="font-semibold text-gray-300 print:text-gray-800">
                                Name:
                            </span>{" "}
                            {paymentDetails.customerName}
                        </p>
                        <p>
                            <span className="font-semibold text-gray-300 print:text-gray-800">
                                Contact:
                            </span>{" "}
                            {paymentDetails.customerContact}
                        </p>
                    </div>

                    {/* ✅ Itemized Order List */}
                    <h3 className="text-lg font-semibold mb-2 text-[#D4AF37] print:text-black">
                        Order Details
                    </h3>
                    <table className="w-full text-sm border-collapse mb-4">
                        <thead>
                            <tr className="border-b border-gray-600 print:border-gray-400">
                                <th className="text-left py-1">Item</th>
                                <th className="text-center py-1">Qty</th>
                                <th className="text-right py-1">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paymentDetails.items.map((item, idx) => (
                                <tr
                                    key={idx}
                                    className="border-b border-gray-800 print:border-gray-200"
                                >
                                    <td className="py-1">{item.menuItem}</td>
                                    <td className="text-center py-1">{item.quantity}</td>
                                    <td className="text-right py-1">
                                        ₹{(item.price * item.quantity).toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* ✅ Total */}
                    <div className="text-right text-lg font-bold text-[#D4AF37] print:text-black">
                        Total: ₹{(paymentDetails.totalAmount).toFixed(2)}
                    </div>

                    {/* ✅ Print Button */}
                    <div className="mt-6 text-center print:hidden">
                        <button
                            onClick={handlePrint}
                            className="bg-[#D4AF37] text-black font-bold py-2 px-6 rounded-lg hover:bg-[#c49f20] transition"
                        >
                            🧾 Print Receipt
                        </button>
                    </div>

                    {/* ✅ Footer */}
                    <div className="text-center text-xs text-gray-400 mt-6 border-t border-gray-700 pt-2 print:text-gray-700 print:border-gray-300">
                        Thank you for dining with us!
                        <br />
                        © {new Date().getFullYear()} TableServe Restaurant
                    </div>
                </div>
            </div>
        );
    };

    // Show a loading state or handle not found case properly
    if (fetchedUser === null) {
        return <div className="bg-black min-h-screen text-white flex items-center justify-center">Loading...</div>;
    }

    if (fetchedUser === undefined) {
        return <NotFound />;
    }

    return (
        <div className="bg-black min-h-screen text-white font-sans">
            <header className="sticky top-0 z-30 bg-black bg-opacity-80 backdrop-blur-md">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <img src="../images/logo.png" alt="Logo" className='w-15' />
                            <div>
                                <h1 className="text-2xl font-bold text-white">{fetchedUser?.name}</h1>
                                <p className="text-sm text-gray-300">Taste the Service</p>
                            </div>
                        </div>
                        <div className="flex-1 max-w-md mx-4 hidden md:block">
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3"><SearchIcon /></span>
                                <input
                                    type="text"
                                    placeholder="Search menu items..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-[#111] text-white rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                                />
                            </div>
                        </div>
                        <button onClick={() => setIsCartOpen(true)} className="relative text-white p-2 rounded-full hover:bg-[#2c2c2c] transition" aria-label="Open cart">
                            <CartIcon />
                            {cartItemCount > 0 && (
                                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-[#D4AF37] text-black text-xs flex items-center justify-center font-bold">{cartItemCount}</span>
                            )}
                        </button>
                    </div>
                    <div className="mt-4 md:hidden">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3"><SearchIcon /></span>
                            <input type="text" placeholder="Search menu items..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-[#111] text-white rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]" />
                        </div>
                    </div>
                </div>
            </header>

            <CategoryFilters selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* FIX: Add a check for when no items match the filter */}
                {filteredMenuItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredMenuItems.map(item => (
                            // FIX: Use item._id for the key
                            <MenuItemCard key={item._id} item={item} onAddToCart={handleAddToCart} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-400 mt-10">
                        <p>No menu items found matching your criteria.</p>
                    </div>
                )}
            </main>

            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} onCheckout={handleCheckout} total={cartTotal} />
            <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} total={cartTotal} onPlaceOrder={handlePlaceOrder} />
            <ToastNotification message={notification} isVisible={!!notification} onHide={() => setNotification('')} />
            <PaymentDetailsModal
                paymentDetails={paymentDetails}
                onClose={() => setPaymentDetails(null)}
            />
        </div>
    );
}
