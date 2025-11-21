import React from "react";

const NotFound = () => {
  return (
    <div className="w-full bg-[url('../images/luxurybg.png')] bg-cover bg-center h-screen ">
      <div className="w-full h-full inset-0 bg-gradient-to-b from-black/90 via-black/60 to-black/100 flex justify-center items-center ">
        <div>
            <div className="flex justify-center"><img src="../images/logo.png" className="w-60"/></div>
            <div className="text-5xl dancingScript text-[#D4AF37]">404 Page Not Found...</div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
