import React from "react";
import { Star } from "lucide-react";
import { NavLink } from "react-router-dom";

export const CardData = [
  {
    name: "Sushi Palace",
    location: "Tokyo, Japan",
    description: "A premium sushi experience with authentic Japanese flavors.",
    image: "../images/res1.png",
  },
  {
    name: "Ocean Bites",
    location: "Osaka, Japan",
    description: "Famous for fresh seafood and creative sushi rolls.",
    image: "../images/res2.png",
  },
  {
    name: "Zen Sushi Bar",
    location: "Kyoto, Japan",
    description: "A cozy restaurant that blends tradition with modern taste.",
    image: "../images/res3.png",
  },
];

const SubscriptionPlans = [
  {
    price: "$50",
    title: "Monthly Plan",
    description: [
      "Get full hotel management features for 1 month.",
      "Cancel anytime.",
    ],
    image: "../images/res1.png",
  },
  {
    price: "$120",
    title: "3-Month Plan",
    description: ["Best value — save 20% with 3-month billing."],
    image: "../images/res2.png",
  },
  {
    price: "$400",
    title: "Annual Plan",
    description: ["Save 30% and enjoy uninterrupted service for a full year."],
    image: "../images/res3.png",
  },
];

const SubscriptionRow = ({ price, title, description, image }) => {
  return (
    <div className="flex flex-col md:flex-row w-full h-64 overflow-hidden justify-center ">
      {/* Left Side (Dark Background + Text) */}
      <div className="bg-black text-white flex flex-col justify-center px-6 py-6 md:w-1/4 ">
        <h2 className="dancingScript text-2xl font-bold text-[#D4AF37]">
          {price}
        </h2>
        <h3 className="dancingScript uppercase text-lg font-semibold mt-1">
          {title}
        </h3>
        <ul className="mt-2 space-y-1 text-gray-300 text-sm">
          {description.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <button className="mt-4 border dancingScript font-bold border-[#D4AF37] text-[#D4AF37] px-4 py-2 hover:bg-[#D4AF37] hover:text-black transition-all duration-300 w-fit">
          Subscribe Now
        </button>
      </div>

      {/* Right Side (Image) */}
      <div className="relative">
        {/* Image */}
        <img src={image} alt={title} className="w-full h-full object-cover" />

        {/* Gradient Overlay (darkens only left side) */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/100 via-black/10 to-transparent"></div>
      </div>
    </div>
  );
};

const Card = ({ name, description, image, location }) => {
  return (
    <div className="bg-[#111] overflow-hidden flex flex-col">
      {/* Image */}
      <img src={image} alt={name} className="h-60 w-full object-cover" />

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <h3 className="dancingScript text-xl font-semibold text-white">
          {name} : {location}
        </h3>
        <p className="text-gray-400 mt-2 text-sm">{description}</p>

        {/* Rating */}
        <div className="flex mt-4 text-[#D4AF37]">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-[#D4AF37]" />
          ))}
        </div>
      </div>
    </div>
  );
};

const imageUrls = {
  tall: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop",
  small:
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop",
  large:
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=1980&auto=format&fit=crop",
};

const Home = () => {
  return (
    <>
      {/* 1st */}
      <div className="w-full h-screen bg-[url('../images/luxurybg.png')] bg-cover bg-center mt-[-120px] rounded-b-4xl">
        <div className="w-full h-full inset-0 bg-gradient-to-b from-black/90 via-black/60 to-black/100">
          <div className="z-10 flex flex-col items-center justify-center h-full text-center px-5">
            <p className="text-white text-lg md:text-xl italic dancingScript">
              Best Manager For your Restaurant
            </p>

            <h1 className="text-[#D4AF37] text-3xl md:text-5xl font-bold max-w-3xl leading-snug uppercase dancingScript">
              TASTE THE SERVICE OF <br /> TableServe
            </h1>

            <p className="text-gray-300 mt-4 max-w-xl text-sm md:text-base ">
              We only use to provide best service to our customer's, register
              your restaurant and get the best service.
            </p>
            <NavLink  to="/login" className="cursor-pointer mt-8 text-2xl dancingScript uppercase border-transparent border text-black font-bold bg-[#D4AF37] shadow-sm shadow-[#D4AF37] hover:bg-transparent hover:text-[#D4AF37] hover:border-[#D4AF37] px-7 py-2 magic-button">
              get started
            </NavLink>
          </div>
        </div>
      </div>
      {/* 2nd */}
      <div className="w-full mt-25">
        <div className="z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <p className="text-white italic dancingScript">Our</p>

          <h1 className="text-[#D4AF37] text-xl md:text-2xl font-bold max-w-3xl leading-snug uppercase dancingScript">
            valuable coustomer
          </h1>

          <p className="text-gray-300 mt-4 max-w-xl text-sm md:text-base ">
            We have multiple customers who trust on us
            <br /> and use our services.
          </p>
        </div>
        <div className="flex justify-center items-center mt-10">
          <section className="bg-black min-h-screen flex items-center justify-center px-4 py-10">
            <div className="max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
              {CardData.map((item, idx) => (
                <Card key={idx} {...item} />
              ))}
            </div>
          </section>
        </div>
      </div>
      {/* 3rd */}
      <div className="w-full flex">
        <img src="../images/luxurybg(1).png" className="brightness-75" alt="" />
      </div>
      {/* 4th */}
      <div className="w-full mt-25">
        <div className="z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <p className="text-white italic dancingScript">Our</p>

          <h1 className="text-[#D4AF37] text-xl md:text-2xl font-bold max-w-3xl leading-snug uppercase dancingScript">
            Services
          </h1>

          <p className="text-gray-300 mt-4 max-w-xl text-sm md:text-base ">
            We have multiple customers who trust on us
            <br /> and use our services.
          </p>
        </div>

        <section className="bg-black min-h-screen flex flex-col justify-center px-4 py-10 gap-4">
          {SubscriptionPlans.map((plan, idx) => (
            <SubscriptionRow key={idx} {...plan} />
          ))}
        </section>
      </div>
      {/* 5th */}
      <div className="w-full flex mt-10">
        <img src="../images/salmon 1.png" className="brightness-50" alt="" />
      </div>
      {/* 6th */}
      <div className="w-full mt-25">
        <div className="z-10 flex flex-col items-center justify-center h-full text-center px-5">
          <p className="text-white italic dancingScript">About us</p>

          <h1 className="text-[#D4AF37] text-xl md:text-2xl font-bold max-w-3xl leading-snug uppercase dancingScript">
            Our Story
          </h1>

          <p className="text-gray-300 mt-4 max-w-xl text-sm md:text-base ">
            How we provide best services <br /> for the Restaurant
          </p>
        </div>

        <div className="bg-[#000000] flex items-center justify-center p-4 sm:p-8">
          <div className="container mx-auto max-w-6xl p-8 sm:p-15 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Image Collage Section */}
              <div className="lg:col-span-3 grid grid-cols-2 grid-rows-2 h-[60vh] gap-1 ">
                {/* Tall Image on the Left */}
                <div className="row-span-2">
                  <img
                    src={imageUrls.tall}
                    alt="Chef preparing food"
                    className="w-full h-full object-cover shadow"
                  />
                </div>
                {/* Small Image Top Right */}
                <div className="row-span-1">
                  <img
                    src={imageUrls.small}
                    alt="Plated dish"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Large Image Bottom Right */}
                <div className="row-span-1">
                  <img
                    src={imageUrls.large}
                    alt="Cooking with fire"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Text Content Section */}
              <div className="lg:col-span-2 flex flex-col justify-center text-gray-300 ">
                <p className="mb-6 text-sm sm:text-base leading-relaxed">
                 A Table Serve Restaurant Management System is a comprehensive software and 
                 hardware solution designed specifically for dining establishments where guests
                 are seated, served by waitstaff, and pay after their meal. It acts as the 
                central nervous system for the entire operation, coordinating actions between
                the front-of-house (dining area), the back-of-house (kitchen), and management.
                </p>

                {/* Custom Button */}
                <button className="mt-4 uppercase dancingScript border dancingScript font-bold border-[#D4AF37] text-[#D4AF37] px-4 py-2 hover:bg-[#D4AF37] hover:text-black transition-all duration-300 w-fit">
                  more about us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
