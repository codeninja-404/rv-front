// // // import React from "react";
// // // import { Input, Select, DatePicker, Button } from "antd";
// // // import { FaArrowRight } from "react-icons/fa";

// // // const { Option } = Select;

// // // const BookingForm = () => {
// // //   return (
// // //     <div className="flex flex-col md:flex-row items-center justify-center  bg-white py-5">
// // //       {/* Left Image Section */}
// // //       <div className="w-full md:w-1/2">
// // //         <img
// // //           src="https://images.unsplash.com/photo-1524494860062-9442631ee30e?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
// // //           alt="Booking"
// // //           className="w-full h-full object-cover"
// // //         />
// // //       </div>

// // //       {/* Right Form Section */}
// // //       <div className="w-full md:w-1/2 p-10">
// // //         <div className="text-green-600 text-sm font-semibold">Booking Now</div>
// // //         <h1 className="text-4xl font-bold mt-2">
// // //           Book Your Wilderness Retreat Instantly!
// // //         </h1>

// // //         <form className="mt-6 space-y-4">
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //             {/* Name */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Name
// // //               </label>
// // //               <Input
// // //                 placeholder="Enter Your Name"
// // //                 size="large"
// // //                 className="h-12"
// // //               />
// // //             </div>

// // //             {/* Email */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Email
// // //               </label>
// // //               <Input
// // //                 type="email"
// // //                 placeholder="Enter Your Email"
// // //                 size="large"
// // //                 className="h-12"
// // //               />
// // //             </div>

// // //             {/* Phone Number */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Phone Number
// // //               </label>
// // //               <Input
// // //                 type="tel"
// // //                 placeholder="Enter Your Phone Number"
// // //                 size="large"
// // //                 className="h-12"
// // //               />
// // //             </div>

// // //             {/* Selected Spot */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Selected Spot
// // //               </label>
// // //               <Select placeholder="Select Spot" size="large" className="w-full">
// // //                 <Option value="lakeside">Lakeside Cabin</Option>
// // //                 <Option value="forest">Forest Retreat</Option>
// // //                 <Option value="mountain">Mountain View</Option>
// // //               </Select>
// // //             </div>

// // //             {/* Check-in */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Check-in
// // //               </label>
// // //               <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
// // //             </div>

// // //             {/* Check-out */}
// // //             <div>
// // //               <label className="block text-sm font-medium text-gray-700">
// // //                 Check-out
// // //               </label>
// // //               <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
// // //             </div>
// // //           </div>

// // //           {/* Payment Options */}
// // //           <div>
// // //             <label className="block text-sm font-medium text-gray-700">
// // //               Payment Options
// // //             </label>
// // //             <Select
// // //               placeholder="Stripe / PayPal"
// // //               size="large"
// // //               className="w-full"
// // //             >
// // //               <Option value="stripe">Stripe</Option>
// // //               <Option value="paypal">PayPal</Option>
// // //               <Option value="credit-card">Credit Card</Option>
// // //               <Option value="bank-transfer">Bank Transfer</Option>
// // //             </Select>
// // //           </div>

// // //           {/* Confirm Reservation Button */}

// // //           <div className=" flex items-center justify-end mt-8">
// // //             <button className="bg-yellow-500 text-white px-8 py-3 flex items-center gap-3  hover:bg-yellow-600 transition-colors duration-300 text-base font-medium">
// // //               Confirm Reservation <FaArrowRight />
// // //             </button>
// // //           </div>
// // //         </form>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default BookingForm;

// // import React from "react";
// // import { Input, Select, DatePicker, Button } from "antd";
// // import { FaArrowRight } from "react-icons/fa";

// // const { Option } = Select;

// // const BookingForm = ({ campsites }) => {
// //   const campsite = campsites[0]; // Only A Step Above RV Park

// //   return (
// //     <div className="flex flex-col md:flex-row items-center justify-center bg-white py-5">
// //       <div className="w-full md:w-1/2">
// //         <img
// //           src={campsite.image}
// //           alt="Booking"
// //           className="w-full h-full object-cover"
// //         />
// //       </div>

// //       <div className="w-full md:w-1/2 p-10">
// //         <div className="text-green-600 text-sm font-semibold">Booking Now</div>
// //         <h1 className="text-4xl font-bold mt-2">
// //           Book Your Stay at A Step Above RV Park
// //         </h1>

// //         <form className="mt-6 space-y-4">
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Name
// //               </label>
// //               <Input
// //                 placeholder="Enter Your Name"
// //                 size="large"
// //                 className="h-12"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Email
// //               </label>
// //               <Input
// //                 type="email"
// //                 placeholder="Enter Your Email"
// //                 size="large"
// //                 className="h-12"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Phone Number
// //               </label>
// //               <Input
// //                 type="tel"
// //                 placeholder="Enter Your Phone Number"
// //                 size="large"
// //                 className="h-12"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Selected Spot
// //               </label>
// //               <Select
// //                 defaultValue={campsite.title}
// //                 size="large"
// //                 className="w-full"
// //                 disabled
// //               >
// //                 <Option value={campsite.title}>{campsite.title}</Option>
// //               </Select>
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Check-in
// //               </label>
// //               <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-gray-700">
// //                 Check-out
// //               </label>
// //               <DatePicker className="w-full" size="large" format="DD/MM/YYYY" />
// //             </div>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700">
// //               Payment Options
// //             </label>
// //             <Select
// //               placeholder="Stripe / PayPal"
// //               size="large"
// //               className="w-full"
// //             >
// //               <Option value="stripe">Stripe</Option>
// //               <Option value="paypal">PayPal</Option>
// //               <Option value="credit-card">Credit Card</Option>
// //               <Option value="bank-transfer">Bank Transfer</Option>
// //             </Select>
// //           </div>

// //           <div className="flex items-center justify-end mt-8">
// //             <Button
// //               type="primary"
// //               htmlType="submit"
// //               className="bg-yellow-500 text-white px-8 py-3 flex items-center gap-3 hover:bg-yellow-600 transition-colors duration-300 text-base font-medium border-none"
// //             >
// //               Confirm Reservation <FaArrowRight />
// //             </Button>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default BookingForm;
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { campsiteData } from "../../../data";

// const BookingForm = ({ campsites }) => {
//   const navigate = useNavigate();
//   const campsite = campsites[0]; // Only A Step Above RV Park
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     guests: 1,
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Basic validation
//     if (!formData.checkIn || !formData.checkOut || formData.guests < 1) {
//       alert("Please fill in all fields correctly.");
//       return;
//     }
//     // Navigate to checkout with campsite ID
//     navigate(`/checkout/${campsite.id}`, { state: { booking: formData } });
//   };

//   return (
//     <div className="py-12 px-4 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-4xl font-serif font-bold text-center mb-10 text-gray-800">
//           Book Your Stay at {campsite.title}
//         </h2>
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-6 shadow-md max-w-lg mx-auto space-y-6"
//         >
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Check-In Date
//             </label>
//             <input
//               type="date"
//               name="checkIn"
//               value={formData.checkIn}
//               onChange={handleChange}
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
//               min={new Date().toISOString().split("T")[0]}
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Check-Out Date
//             </label>
//             <input
//               type="date"
//               name="checkOut"
//               value={formData.checkOut}
//               onChange={handleChange}
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
//               min={
//                 formData.checkIn
//                   ? new Date(new Date(formData.checkIn).getTime() + 86400000)
//                       .toISOString()
//                       .split("T")[0]
//                   : new Date().toISOString().split("T")[0]
//               }
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700 font-medium mb-2">
//               Number of Guests
//             </label>
//             <input
//               type="number"
//               name="guests"
//               value={formData.guests}
//               onChange={handleChange}
//               min="1"
//               max="6"
//               className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-yellow-500 text-white py-3 rounded hover:bg-yellow-600 transition-colors duration-200"
//           >
//             Check Availability
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookingForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Select, DatePicker, Button } from "antd";
import { FaArrowRight } from "react-icons/fa";
import { campsiteData } from "../../../data";
import "antd/dist/reset.css"; // Import Ant Design styles

const { Option } = Select;

const BookingForm = ({ campsites }) => {
  const navigate = useNavigate();
  const campsite = campsites[0]; // Only A Step Above RV Park

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: null,
    checkOut: null,
    paymentOption: "",
  });

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (name, date) => {
    setFormData((prev) => ({
      ...prev,
      [name]: date ? date.format("DD/MM/YYYY") : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.checkIn ||
      !formData.checkOut ||
      !formData.paymentOption
    ) {
      alert("Please fill in all fields.");
      return;
    }
    if (
      new Date(formData.checkIn.split("/").reverse().join("-")) >=
      new Date(formData.checkOut.split("/").reverse().join("-"))
    ) {
      alert("Check-out date must be after check-in date.");
      return;
    }
    // Navigate to checkout with booking data
    navigate(`/checkout/${campsite.id}`, { state: { booking: formData } });
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center bg-white py-5">
      <div className="w-full md:w-1/2">
        <img
          src={campsite.image}
          alt="Booking"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full md:w-1/2 p-10">
        <div className="text-green-600 text-sm font-semibold">Booking Now</div>
        <h1 className="text-4xl font-bold mt-2">
          Book Your Stay at {campsite.title}
        </h1>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <Input
                placeholder="Enter Your Name"
                size="large"
                className="h-12"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter Your Email"
                size="large"
                className="h-12"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Phone Number
              </label>
              <Input
                type="tel"
                placeholder="Enter Your Phone Number"
                size="large"
                className="h-12"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Selected Spot
              </label>
              <Select
                defaultValue={campsite.title}
                size="large"
                className="w-full"
                disabled
              >
                <Option value={campsite.title}>{campsite.title}</Option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Check-in
              </label>
              <DatePicker
                className="w-full"
                size="large"
                format="DD/MM/YYYY"
                onChange={(date) => handleDateChange("checkIn", date)}
                disabledDate={(current) =>
                  current && current < new Date().setHours(0, 0, 0, 0)
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Check-out
              </label>
              <DatePicker
                className="w-full"
                size="large"
                format="DD/MM/YYYY"
                onChange={(date) => handleDateChange("checkOut", date)}
                disabledDate={(current) =>
                  current &&
                  (current <
                    new Date(
                      formData.checkIn?.split("/").reverse().join("-")
                    ) ||
                    current <= new Date().setHours(0, 0, 0, 0))
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Payment Options
            </label>
            <Select
              placeholder="Stripe / PayPal"
              size="large"
              className="w-full"
              onChange={(value) => handleChange("paymentOption", value)}
            >
              <Option value="stripe">Stripe</Option>
              <Option value="paypal">PayPal</Option>
              <Option value="credit-card">Credit Card</Option>
              <Option value="bank-transfer">Bank Transfer</Option>
            </Select>
          </div>

          <div className="flex items-center justify-end mt-8">
            <button className="w-full bg-yellow-500 text-white py-3  hover:bg-yellow-600 transition-colors duration-200">
              Check Availability
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
