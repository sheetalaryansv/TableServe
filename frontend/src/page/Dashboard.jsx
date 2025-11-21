import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Leftbar from "../component/ui/Leftbar";
import api from "../api";
import MenuItem from "../component/MenuItem";
import KYCVerification from "../component/KYCVerification";
import KYCSubmission from "../component/KYCSubmission";
import RestaurantDashboard from "../component/RestaurantDashboard";
import QrCode from "../component/QrCode";
import OrderManagementPage from "../component/OrderManagementPage";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [fetchedUser, setFetchedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("Dashboard");
  const [restaurantData, setRestaurantData] = useState(null);
  

  // ✅ Load user from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch (err) {
      console.error("Invalid user data in localStorage", err);
      localStorage.removeItem("user");
    } finally {
      setLoading(false);
    }
  }, []);

  // ✅ Fetch user details from API
  useEffect(() => {
    if (!user?._id) return;
    const fetchUserData = async () => {
      try {
        const res = await api.get(`/users/fetchData?userId=${user._id}`);
        const parsedUser =
          typeof res.data.data === "string"
            ? JSON.parse(res.data.data)
            : res.data.data;
        setFetchedUser(parsedUser);        
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };
    fetchUserData();
  }, [user?._id]);

  // ✅ Fetch restaurant data
  useEffect(() => {
    if (!fetchedUser?._id) return;
    const fetchRestaurantData = async () => {
      try {
        const res = await api.get(`/users/getRestaurantByOwnerId?ownerId=${fetchedUser._id}`);
        const parsedRestaurant =
          typeof res.data.data === "string"
            ? JSON.parse(res.data.data)
            : res.data.data;
        setRestaurantData(parsedRestaurant);      
        
      } catch (error) {
        console.error("Error fetching restaurant data:", error);
      }
    };
    fetchRestaurantData();
  }, [fetchedUser?._id]);


  // ✅ Logout handler
  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/");
    }
  };

  if (loading) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

  // ✅ Renders the component based on selected sidebar item
  const renderContent = () => {
    if (!fetchedUser) return null;

    const { kycSubmitted, verified } = fetchedUser;

    if (!kycSubmitted) {
      return <KYCSubmission handleLogout={handleLogout} user={user} setUser={setUser} />;
    }

    if (!verified) {
      return <KYCVerification handleLogout={handleLogout} />;
    }

    return (
      <div className="flex">
        <Leftbar logout={handleLogout} onSelect={setActivePage} activePage={activePage} />
        <div className="flex-1">
          {activePage === "Dashboard" && <RestaurantDashboard name={restaurantData?.name} resId={restaurantData?._id} table={restaurantData?.tables} />}
          {activePage === "Menu" && <MenuItem resId={restaurantData?._id}/>}
          {activePage === "Orders" && <OrderManagementPage resId={restaurantData?._id}/>}
          {activePage === "QR Code" && <QrCode qrcode={restaurantData?.QrCodeUrl} name={restaurantData?.name} />}
        </div>
      </div>
    );
  };

  return <>{renderContent()}</>;
}