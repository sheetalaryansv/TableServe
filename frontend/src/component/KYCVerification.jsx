import React from 'react'

const KYCVerification = ({handleLogout}) => {
    return (
        <div className="w-full h-screen flex flex-col justify-center items-center text-center px-4">
            <div className="text-6xl font-bold text-[#D4AF37] mb-6">
                Restaurant Dashboard
            </div>
            <p className="text-gray-300 mb-6">
                Once your given details was verified by Admin,
                <br />
                you are able to access our services.
                <br />
                Thank for visiting!..
                <br />
                <button
                    onClick={handleLogout}
                    className="text-red-600 pt-10 cursor-pointer"
                >
                    Logout
                </button>
            </p>
        </div>
    )
}

export default KYCVerification
