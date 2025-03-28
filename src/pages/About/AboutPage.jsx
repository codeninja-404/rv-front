import React from "react";
import {
  GiCampfire,
  GiCompass,
  GiMapleLeaf,
  GiMountainCave,
} from "react-icons/gi";

const AboutPage = () => {
  const aboutSections = [
    {
      icon: <GiCompass className="text-amber-600 text-4xl" />,
      title: "Our Vision",
      description:
        "We aim to be the premier RV park destination, offering a perfect blend of nature, comfort, and adventure for every traveler.",
    },
    {
      icon: <GiCampfire className="text-amber-600 text-4xl" />,
      title: "True RV Living",
      description:
        "Experience the joy of RV camping with scenic sites, modern amenities, and a warm community atmosphere.",
    },
    {
      icon: <GiMountainCave className="text-amber-600 text-4xl" />,
      title: "Explore & Unwind",
      description:
        "From hiking trails to serene lakes, our RV park is your gateway to outdoor adventure and relaxation.",
    },
    {
      icon: <GiMapleLeaf className="text-amber-600 text-4xl" />,
      title: "Eco-Conscious",
      description:
        "We’re committed to sustainable practices, ensuring our park preserves the natural beauty for future generations.",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-green-50">
      {/* Introduction Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504280390367-5d8f8c9d287f?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-serif font-extrabold text-gray-800 mb-6 tracking-tight drop-shadow-md animate-fade-in">
            Welcome to Wilderness RV Park
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto font-light">
            Nestled in the heart of nature, Wilderness RV Park offers RV
            travelers a luxurious escape with modern amenities, breathtaking
            views, and endless outdoor activities. Discover the perfect spot to
            park, unwind, and explore.
          </p>
        </div>
      </section>

      {/* Company History Section */}
      <section className="py-20 px-4 bg-white relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-12 text-gray-800 tracking-wide">
            Our Journey
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/2">
              <p className="text-gray-600 leading-relaxed text-base md:text-lg font-light">
                Since opening our gates in 2015, Wilderness RV Park has grown
                from a single site in the Rocky Mountains to a network of 20
                premier RV parks across the U.S. Our founder, a lifelong RV
                enthusiast, envisioned a place where travelers could experience
                the freedom of the open road while enjoying the comforts of a
                well-equipped park. Today, we’re proud to offer RV campers a
                home away from home, surrounded by nature’s finest landscapes.
              </p>
            </div>
            <div className="md:w-1/2 h-96 relative group">
              <img
                src="https://images.unsplash.com/photo-1501706362039-c06b2d715385?q=80&w=1470&auto=format&fit=crop"
                alt="RV park in the Rocky Mountains"
                className="w-full h-full object-cover shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <p className="text-white text-sm font-medium">
                  Our first RV park in the Rocky Mountains, established in 2015.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-50 to-amber-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-12 text-gray-800 tracking-wide">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {aboutSections.map((section, index) => (
              <div
                key={index}
                className="bg-white p-6 flex flex-col items-center text-center shadow-lg transform hover:-translate-y-2 transition-all duration-300 border-t-4 border-amber-600"
              >
                <div className="mb-4 animate-pulse-once">{section.icon}</div>
                <h3 className="text-lg font-semibold mb-3 text-gray-800 tracking-tight">
                  {section.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  {section.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-4 bg-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508739773434-c26b3d09e206?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-wide drop-shadow-lg">
            Your RV Adventure Starts Here
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto font-light">
            Book your spot at Wilderness RV Park and immerse yourself in the
            beauty of nature with all the comforts of home.
          </p>
          <button className="bg-amber-600 text-white px-8 py-3 text-base font-medium hover:bg-amber-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Reserve Your Spot
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
