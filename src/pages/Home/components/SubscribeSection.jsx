import { useEffect, useState } from "react";

import { Input } from "antd";
import { FaArrowRight } from "react-icons/fa";

const SubscribeSection = () => {
  const [mounted, setMounted] = useState(false);

  // Handle client-side rendering for Ant Design
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-12">
      <div className="relative w-full pt-10 overflow-hidden">
        {/* Background image */}
        <div className="relative h-72 ">
          <img
            src="/searchimg.png"
            alt="Resort background"
            fill
            style={{ objectFit: "cover" }}
            priority
          />

          {/* Content overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="text-white text-3xl md:text-4xl font-serif font-bold mb-8 text-center">
              Subscribe for Updates &<br />
              Special Offers
            </h2>

            <div className="flex flex-col sm:flex-row w-full max-w-md mx-auto px-4">
              <Input
                placeholder="Enter Your E-Mail"
                className="flex-grow"
                style={{
                  marginBottom: "8px",
                }}
              />
              <button className="bg-yellow-500 text-white px-6 py-3  flex items-center gap-2 hover:bg-yellow-600">
                Subscribe <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 640px) {
          .ant-input {
            margin-bottom: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SubscribeSection;
