import React from "react";

// A simple SVG component for the download icon
const DownloadIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-5 w-5 mr-2" 
        viewBox="0 0 20 20" 
        fill="currentColor"
    >
        <path 
            fillRule="evenodd" 
            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.293a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" 
            clipRule="evenodd" 
        />
    </svg>
);

const QrCode = ({qrcode,name}) => {
    // Define the image path in a variable for easier reuse
    const imageUrl = "../images/logo.png";

    return (
        <div className="w-full min-h-screen bg-[#111] flex items-center justify-center p-6 font-sans">
            {/* Main Card - Now a responsive flex container (row on medium screens and up) */}
            <div className="bg-[#111] rounded-2xl shadow-lg overflow-hidden w-full max-w-3xl flex flex-col md:flex-row transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_25px_4px_rgba(212,175,55,0.3)] border border-gray-800">
                
                {/* Left Side: Image */}
                <div className="md:w-1/2 p-6 bg-black/20 flex items-center justify-center">
                    <img
                        src={qrcode}
                        alt="QR Code"
                        className="w-full max-w-xs object-contain rounded-lg"
                    />
                </div>

                {/* Right Side: Description & Action */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-[#D4AF37] mb-3">
                        {name.toUpperCase()} QR Code
                    </h2>
                    <p className="text-gray-400 text-base mb-8">
                        Add this QR code to your restaurant tables to enable customers to easily access your menu and place orders directly from their smartphones. 
                    </p>

                    {/* Download Button - Adjusted width for landscape view */}
                    <a
                        href={qrcode}
                        download="QRCode-Image.png"
                        className="inline-flex items-center justify-center w-full md:w-auto md:self-start px-6 py-3 bg-[#D4AF37] text-gray-950 font-bold rounded-lg transition-transform transform hover:bg-yellow-500 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111] focus:ring-yellow-500"
                    >
                        <DownloadIcon />
                        Download Image
                    </a>
                </div>
            </div>
        </div>
    );
};

export default QrCode;