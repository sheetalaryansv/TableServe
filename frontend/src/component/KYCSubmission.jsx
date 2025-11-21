import React, { useState } from "react";
import KYCRegistrationModal from "./KYCRegistrationModal";

const KYCSubmission = ({ handleLogout, user, setUser }) => {
  const [isKYCModalOpen, setIsKYCModalOpen] = useState(false);

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center text-center px-4 relative">
      <div className="text-6xl font-bold text-[#D4AF37] mb-6">
        Restaurant Dashboard
      </div>

      <p className="text-gray-300 mb-6">
        Manage your fine dining establishment with elegance and precision.
        <br />
        Complete your KYC registration to unlock premium features.
      </p>

      <button
        onClick={() => setIsKYCModalOpen(true)}
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg shadow-md transition"
      >
        Complete KYC Registration
      </button>

      <div className="text-gray-400 mt-6">
        Secure • Fast • Compliant with regulations
      </div>

      <button
        onClick={handleLogout}
        className="text-red-600 cursor-pointer mt-4"
      >
        Logout
      </button>

      {/* Animated dots */}
      <div className="flex mt-10 space-x-5">
        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.2s]"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-bounce [animation-delay:-0.4s]"></div>
      </div>
      {isKYCModalOpen && (
        <KYCRegistrationModal
          
          userId={user?._id}
          onClose={() => setIsKYCModalOpen(false)}
          onSubmit={(data) => {
            setUser((prev) => ({ ...prev, ...data, kycSubmitted: true }));
            setIsKYCModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default KYCSubmission;
