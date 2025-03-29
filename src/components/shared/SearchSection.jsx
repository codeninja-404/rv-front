// // import React from "react";
// // import { Input, Select } from "antd";
// // import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

// // const { Option } = Select;

// // const SearchSection = () => {
// //   return (
// //     <div
// //       className="relative w-full h-[400px] bg-cover bg-center flex items-center justify-center"
// //       style={{
// //         backgroundImage: 'url("searchimg.png")', // Replace with your image URL
// //       }}
// //     >
// //       {/* Overlay for better text readability */}
// //       <div className="absolute inset-0 bg-black opacity-40"></div>

// //       {/* Content */}
// //       <div className="relative z-10 text-center text-white px-4">
// //         {/* Heading */}
// //         <h2 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">
// //           Inspired by RoverPass & Firefly Reservations
// //         </h2>

// //         {/* Search Bar */}
// //         <div className="flex flex-col md:flex-row items-center gap-3 max-w-5xl mx-auto">
// //           {/* Search Input */}
// //           <Input
// //             placeholder="Where do you want to go?"
// //             className="w-full h-12 rounded text-black"
// //             style={{ padding: "0 16px" }}
// //           />

// //           {/* Dropdown 1: Map */}
// //           <Select
// //             defaultValue="Lakeside Haven"
// //             className="w-full"
// //             suffixIcon={<FaMapMarkerAlt className="text-gray-500" />}
// //             dropdownStyle={{ minWidth: "200px" }}
// //             style={{ height: "48px" }} // Increase height to match h-12 (48px)
// //             popupClassName="sharp-dropdown" // For dropdown menu styling
// //             getPopupContainer={(trigger) => trigger.parentNode} // Ensure dropdown renders in the correct position
// //           >
// //             <Option value="Lakeside Haven">Lakeside Haven</Option>
// //           </Select>

// //           {/* Dropdown 2: Calendar */}
// //           <Select
// //             defaultValue="Pine Retreat"
// //             className="w-full"
// //             suffixIcon={<FaCalendarAlt className="text-gray-500" />}
// //             dropdownStyle={{ minWidth: "200px" }}
// //             style={{ height: "48px" }} // Increase height to match h-12 (48px)
// //             popupClassName="sharp-dropdown" // For dropdown menu styling
// //             getPopupContainer={(trigger) => trigger.parentNode} // Ensure dropdown renders in the correct position
// //           >
// //             <Option value="Pine Retreat">Pine Retreat</Option>
// //           </Select>

// //           {/* Book Your Spot Button */}
// //           <button className="w-full bg-yellow-500 text-white px-6 py-3 flex items-center justify-center gap-2 hover:bg-yellow-600 h-12">
// //             Book Your Spot <FaArrowRight />
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SearchSection;

// import React from "react";
// import { Breadcrumb, Input, Select } from "antd";
// import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const { Option } = Select;

// const SearchSection = ({ contact = false }) => {
//   const locations = [
//     { value: "lakeside-haven", label: "Lakeside Haven" },
//     { value: "mountain-view", label: "Mountain View" },
//     { value: "forest-glade", label: "Forest Glade" },
//     { value: "desert-oasis", label: "Desert Oasis" },
//   ];

//   const dates = [
//     { value: "this-weekend", label: "This Weekend" },
//     { value: "next-week", label: "Next Week" },
//     { value: "this-month", label: "This Month" },
//     { value: "custom", label: "Custom Date" },
//   ];

//   return (
//     <div
//       className="relative w-full h-[450px] bg-cover bg-center flex items-center justify-center"
//       style={{
//         backgroundImage:
//           'url("https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
//       }}
//     >
//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>

//       {/* Content */}
//       <div className="relative z-10 text-center text-white px-4 md:px-8">
//         {/* Heading */}
//         {contact ? (
//           <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 md:mb-12 drop-shadow-lg">
//             Contact
//           </h2>
//         ) : (
//           <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 md:mb-12 drop-shadow-lg">
//             Discover Your Next Adventure
//           </h2>
//         )}

//         {/* Search Bar */}
//         {contact ? (
//           <div className="flex flex-col md:flex-row items-center gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-md p-4 shadow-lg">
//             <div className="bg-gray-100 py-3 px-6">
//               <div className="max-w-7xl mx-auto">
//                 <Breadcrumb separator="|">
//                   <Breadcrumb.Item>
//                     <Link
//                       to="/"
//                       className="text-gray-600 hover:text-yellow-500"
//                     >
//                       Home
//                     </Link>
//                   </Breadcrumb.Item>
//                   <Breadcrumb.Item>
//                     <span className="text-yellow-500">Contact</span>
//                   </Breadcrumb.Item>
//                 </Breadcrumb>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <div className="flex flex-col md:flex-row items-center gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-md p-4 shadow-lg">
//             {/* Search Input */}
//             <Input
//               placeholder="Search destinations..."
//               className="w-full h-12 !rounded-none text-black text-base"
//               style={{ padding: "0 20px" }}
//               prefix={<FaMapMarkerAlt className="text-gray-400" />}
//             />

//             {/* Location Dropdown */}
//             <Select
//               defaultValue="lakeside-haven"
//               className="w-full text-black"
//               suffixIcon={<FaMapMarkerAlt className="text-gray-500" />}
//               dropdownStyle={{ minWidth: "250px", borderRadius: "8px" }}
//               style={{ height: "56px" }}
//               popupClassName="sharp-dropdown"
//               getPopupContainer={(trigger) => trigger.parentNode}
//             >
//               {locations.map((location) => (
//                 <Option key={location.value} value={location.value}>
//                   {location.label}
//                 </Option>
//               ))}
//             </Select>

//             {/* Date Dropdown */}
//             <Select
//               defaultValue="this-weekend"
//               className="w-full text-black"
//               suffixIcon={<FaCalendarAlt className="text-gray-500" />}
//               dropdownStyle={{ minWidth: "250px", borderRadius: "8px" }}
//               style={{ height: "56px" }}
//               popupClassName="sharp-dropdown"
//               getPopupContainer={(trigger) => trigger.parentNode}
//             >
//               {dates.map((date) => (
//                 <Option key={date.value} value={date.value}>
//                   {date.label}
//                 </Option>
//               ))}
//             </Select>

//             {/* Book Button */}
//             <button className="w-full text-nowrap bg-yellow-500 text-white px-6 py-3  flex items-center gap-2 hover:bg-yellow-600 md:w-auto justify-center transition-colors duration-300 h-12 text-base font-medium">
//               Find Your Spot <FaArrowRight />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchSection;
import React from "react";
import { Breadcrumb, Input, DatePicker } from "antd";
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const SearchSection = ({ contact = false }) => {
  return (
    <div
      className="md:sticky top-18 z-50 w-full bg-gray-800 py-4 shadow-lg bg-cover bg-center"
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-left px-4 md:px-8 max-w-6xl mx-auto">
        {/* Heading */}
        {/* {contact ? (
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 text-white drop-shadow-lg">
            Contact
          </h2>
        ) : (
          <></>
        )} */}

        {/* Search Bar */}
        {contact ? (
          <div className="flex flex-col md:flex-row items-start gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20 ">
            <div className="bg-gray-100 py-3 px-6 w-full">
              <Breadcrumb separator="|">
                <Breadcrumb.Item>
                  <Link to="/" className="text-gray-600 hover:text-yellow-500">
                    Home
                  </Link>
                </Breadcrumb.Item>
                <Breadcrumb.Item>
                  <span className="text-yellow-500">Contact</span>
                </Breadcrumb.Item>
              </Breadcrumb>
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row items-start gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20 ">
            {/* Search Input */}
            <div className="w-full">
              <label className="block text-white text-sm font-medium mb-2">
                Destination
              </label>
              <Input
                placeholder="Destination, City/State, or Campground Name"
                className="w-full h-12 !rounded-none text-black text-base"
                style={{ padding: "0 20px" }}
                prefix={<FaMapMarkerAlt className="text-gray-400" />}
              />
            </div>

            {/* Check-In Date Picker */}
            <div className="w-full">
              <label className="block text-white text-sm font-medium mb-2">
                Check In
              </label>
              <DatePicker
                placeholder="Check In"
                className="w-full h-12 !rounded-none text-black"
                suffixIcon={<FaCalendarAlt className="text-gray-500" />}
                style={{ padding: "0 20px" }}
                popupClassName="sharp-dropdown"
                getPopupContainer={(trigger) => trigger.parentNode}
              />
            </div>

            {/* Check-Out Date Picker */}
            <div className="w-full">
              <label className="block text-white text-sm font-medium mb-2">
                Check Out
              </label>
              <DatePicker
                placeholder="Check Out"
                className="w-full h-12 !rounded-none text-black"
                suffixIcon={<FaCalendarAlt className="text-gray-500" />}
                style={{ padding: "0 20px" }}
                popupClassName="sharp-dropdown"
                getPopupContainer={(trigger) => trigger.parentNode}
              />
            </div>

            {/* Search Button */}
            <div className="w-full md:w-auto flex items-end md:pt-7">
              <button className="w-full md:w-auto text-nowrap bg-yellow-500 text-white px-6 py-3 flex items-center gap-2 hover:bg-yellow-600 transition-colors duration-300 h-12 text-base font-medium">
                Find Your Spot <FaArrowRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchSection;
