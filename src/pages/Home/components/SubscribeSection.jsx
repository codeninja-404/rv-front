import { useEffect, useState } from "react";
import { Input } from "antd";
import { FaArrowRight } from "react-icons/fa";

const SubscribeSection = () => {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");

  // Handle client-side rendering for Ant Design
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubscribe = () => {
    if (email) {
      console.log("Subscribed with email:", email);
      setEmail(""); // Clear input after submission
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 my-16">
      <div className="relative w-full  overflow-hidden  shadow-lg">
        {/* Background image */}
        <div className="relative h-80">
          <img
            src="https://images.unsplash.com/photo-1667420140866-01d37a043536?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Scenic RV camping landscape"
            className="w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30"></div>

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h2 className="text-white text-3xl md:text-5xl font-serif font-bold mb-10 text-center drop-shadow-lg">
              Stay in the Loop with
              <br />
              Exclusive RV Offers
            </h2>

            <div className="flex flex-col sm:flex-row w-full max-w-lg mx-auto ">
              <Input
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow h-12 rounded-lg text-base text-black"
                style={{ padding: "0 16px" }}
              />
              <button
                onClick={handleSubscribe}
                className="bg-green-600 text-white px-6 py-3 flex items-center justify-center gap-2  hover:bg-green-700 transition-colors duration-300 h-12 text-base font-medium"
              >
                Subscribe <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribeSection;
