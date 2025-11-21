import React from 'react';

const Footer = () => {
  return (
    <footer className="relative font-sans antialiased">
      <div className="absolute inset-0">
        <img
          src="/images/footer.png "
          alt="Fine dining restaurant background"
          className="w-full h-full object-cover brightness-30"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_10%,rgba(0,0,0,0.8))]"></div>
      </div>

      {/* Content Container */}
      <div className="relative container mx-auto px-6 py-20 text-center text-gray-200 flex flex-col items-center">
        
        {/* Main Heading */}
        <div className="mb-8">
          <p className="text-xl md:text-2xl tracking-wider uppercase dancingScript">WE ARE READY TO GIVE YOU</p>
          <h2 
            className="text-4xl md:text-6xl font-bold text-[#D4AF37] tracking-wide uppercase dancingScript" 
          >
            The Best Dining Experience
          </h2>
        </div>
        
        <img
          src="../images/logo.png"
          alt="TableServe Logo"
          className="w-28 h-auto mb-8 opacity-90"
        />

        {/* Social Media Links */}
        <div className="flex items-center space-x-8 text-xs tracking-widest uppercase">
          <a href="#" className="border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors">Instagram</a>
          <a href="#" className="border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors">Twitter</a>
          <a href="#" className="border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors">Facebook</a>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;