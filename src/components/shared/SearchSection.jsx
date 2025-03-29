// // import React, { useState, useEffect, useRef } from "react";
// import { Input, DatePicker, Button, Breadcrumb, Popover } from "antd";
// import {
//   SearchOutlined,
//   EnvironmentOutlined,
//   UserOutlined,
//   CalendarOutlined,
//   MinusOutlined,
//   PlusOutlined,
// } from "@ant-design/icons";
// import { Link } from "react-router-dom";
// import dayjs from "dayjs";
// import { useEffect, useRef, useState } from "react";

// const { RangePicker } = DatePicker;

// const SearchSection = ({ contact = false }) => {
//   const [searchType, setSearchType] = useState("destination");
//   const [isSticky, setIsSticky] = useState(false);
//   const [guestPopoverVisible, setGuestPopoverVisible] = useState(false);
//   const [guests, setGuests] = useState({
//     adults: 0,
//     children: 0,
//     pets: 0,
//   });

//   const guestInputRef = useRef(null);
//   const dateFormat = "MMM D";

//   // Calculate total guests for display
//   const totalGuests =
//     guests.adults + guests.children + (guests.pets > 0 ? 1 : 0);

//   // Handle guest count changes
//   const updateGuestCount = (type, increment) => {
//     setGuests((prev) => ({
//       ...prev,
//       [type]: Math.max(0, prev[type] + increment),
//     }));
//   };

//   // Format date range for display using Day.js
//   const formatDateRange = (dates) => {
//     if (!dates || dates.length !== 2) return "";
//     return `${dayjs(dates[0]).format(dateFormat)} – ${dayjs(dates[1]).format(
//       dateFormat
//     )}`;
//   };

//   // Handle scroll for sticky behavior
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsSticky(window.scrollY > 100);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Guest popover content
//   const guestPopoverContent = (
//     <div className="p-2 w-64">
//       <div className="flex justify-between items-center py-2">
//         <div>
//           <div className="font-medium text-gray-800">ADULTS</div>
//           <div className="text-sm text-gray-600">Ages 13 or above</div>
//         </div>
//         <div className="flex items-center gap-3">
//           <button
//             className={`w-8 h-8 rounded-full flex items-center justify-center border ${
//               guests.adults > 0
//                 ? "border-gray-400 text-gray-600"
//                 : "border-gray-200 text-gray-300"
//             }`}
//             onClick={() => updateGuestCount("adults", -1)}
//             disabled={guests.adults === 0}
//           >
//             <MinusOutlined />
//           </button>
//           <span className="w-4 text-center">{guests.adults}</span>
//           <button
//             className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
//             onClick={() => updateGuestCount("adults", 1)}
//           >
//             <PlusOutlined />
//           </button>
//         </div>
//       </div>

//       <div className="border-t border-gray-200 my-2"></div>

//       <div className="flex justify-between items-center py-2">
//         <div>
//           <div className="font-medium text-gray-800">CHILDREN</div>
//           <div className="text-sm text-gray-600">Ages 12 or below</div>
//         </div>
//         <div className="flex items-center gap-3">
//           <button
//             className={`w-8 h-8 rounded-full flex items-center justify-center border ${
//               guests.children > 0
//                 ? "border-gray-400 text-gray-600"
//                 : "border-gray-200 text-gray-300"
//             }`}
//             onClick={() => updateGuestCount("children", -1)}
//             disabled={guests.children === 0}
//           >
//             <MinusOutlined />
//           </button>
//           <span className="w-4 text-center">{guests.children}</span>
//           <button
//             className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
//             onClick={() => updateGuestCount("children", 1)}
//           >
//             <PlusOutlined />
//           </button>
//         </div>
//       </div>

//       <div className="border-t border-gray-200 my-2"></div>

//       <div className="flex justify-between items-center py-2">
//         <div>
//           <div className="font-medium text-gray-800">Any pets?</div>
//         </div>
//         <div className="flex items-center gap-3">
//           <button
//             className={`w-8 h-8 rounded-full flex items-center justify-center border ${
//               guests.pets > 0
//                 ? "border-gray-400 text-gray-600"
//                 : "border-gray-200 text-gray-300"
//             }`}
//             onClick={() => updateGuestCount("pets", -1)}
//             disabled={guests.pets === 0}
//           >
//             <MinusOutlined />
//           </button>
//           <span className="w-4 text-center">{guests.pets}</span>
//           <button
//             className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
//             onClick={() => updateGuestCount("pets", 1)}
//           >
//             <PlusOutlined />
//           </button>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div
//       className={`md:sticky top-18 z-50 w-full py-4 shadow-lg bg-cover bg-center`}
//       style={{
//         backgroundImage:
//           'url("https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
//       }}
//     >
//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>

//       {/* Content */}
//       <div className="relative z-10 px-4 md:px-8 max-w-[1330px] mx-auto">
//         {contact ? (
//           /* Contact Page Breadcrumb */
//           <div className="flex flex-col md:flex-row items-start gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20">
//             <div className="bg-gray-100 py-3 px-6 w-full">
//               <Breadcrumb separator="|">
//                 <Breadcrumb.Item>
//                   <Link to="/" className="text-gray-600 hover:text-yellow-500">
//                     Home
//                   </Link>
//                 </Breadcrumb.Item>
//                 <Breadcrumb.Item>
//                   <span className="text-yellow-500">Contact</span>
//                 </Breadcrumb.Item>
//               </Breadcrumb>
//             </div>
//           </div>
//         ) : (
//           /* Search Form */
//           // <div className=" items-start gap-4  mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20">
//           //   {/* Tab Selector */}
//           //   <div className="flex gap-2 mb-4">
//           //     <button
//           //       className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//           //         searchType === "destination"
//           //           ? "bg-gray-100 text-gray-800 shadow-md"
//           //           : "bg-transparent text-white hover:bg-white/10"
//           //       }`}
//           //       onClick={() => setSearchType("destination")}
//           //     >
//           //       Destination
//           //     </button>
//           //     <div className="relative">
//           //       <button
//           //         className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//           //           searchType === "roadtrip"
//           //             ? "bg-gray-100 text-gray-800 shadow-md"
//           //             : "bg-transparent text-white hover:bg-white/10"
//           //         }`}
//           //         onClick={() => setSearchType("roadtrip")}
//           //       >
//           //         Roadtrip
//           //       </button>
//           //     </div>
//           //   </div>

//           //   <div className="flex gap-4 justify-between flex-1 ">
//           //     {searchType === "destination" ? (
//           //       <div className="flex gap-4 justify-between  flex-1">
//           //         {/* Destination Search */}
//           //         <div className="w-full">
//           //           <Input
//           //             placeholder="Search destinations"
//           //             prefix={<EnvironmentOutlined className="text-gray-400" />}
//           //             className="h-12 border border-gray-300"
//           //             style={{ borderRadius: 0 }}
//           //           />
//           //         </div>
//           //         <div className="w-full">
//           //           <RangePicker
//           //             format={dateFormat}
//           //             placeholder={["Add dates", ""]}
//           //             separator="–"
//           //             suffixIcon={
//           //               <CalendarOutlined className="text-gray-400" />
//           //             }
//           //             className="h-12 border border-gray-300 w-full"
//           //             style={{ borderRadius: 0 }}
//           //             getPopupContainer={(trigger) => trigger.parentNode}
//           //             renderExtraFooter={() => (
//           //               <div className="text-xs text-gray-500 p-2">
//           //                 Select check-in and check-out dates
//           //               </div>
//           //             )}
//           //           />
//           //         </div>
//           //         <div className="w-full">
//           //           <Popover
//           //             content={guestPopoverContent}
//           //             trigger="click"
//           //             open={guestPopoverVisible}
//           //             onOpenChange={setGuestPopoverVisible}
//           //             placement="bottomRight"
//           //             overlayClassName="guest-popover"
//           //             getPopupContainer={(trigger) => trigger.parentNode}
//           //           >
//           //             <Input
//           //               ref={guestInputRef}
//           //               placeholder="Add guests"
//           //               value={
//           //                 totalGuests > 0
//           //                   ? `${totalGuests} guest${
//           //                       totalGuests > 1 ? "s" : ""
//           //                     }`
//           //                   : ""
//           //               }
//           //               prefix={<UserOutlined className="text-gray-400" />}
//           //               className="h-12 border border-gray-300 cursor-pointer"
//           //               style={{ borderRadius: 0 }}
//           //               readOnly
//           //               onClick={() =>
//           //                 setGuestPopoverVisible(!guestPopoverVisible)
//           //               }
//           //             />
//           //           </Popover>
//           //         </div>
//           //       </div>
//           //     ) : (
//           //       <div className="flex gap-4 justify-between  flex-1">
//           //         {/* Roadtrip Search */}
//           //         <div className="w-full ">
//           //           <Input
//           //             placeholder="Starting location"
//           //             prefix={<EnvironmentOutlined className="text-gray-400" />}
//           //             className="h-12 border border-gray-300"
//           //             style={{ borderRadius: 0 }}
//           //           />
//           //         </div>
//           //         <div className="w-full ">
//           //           <Input
//           //             placeholder="Where to?"
//           //             prefix={<EnvironmentOutlined className="text-gray-400" />}
//           //             className="h-12 border border-gray-300"
//           //             style={{ borderRadius: 0 }}
//           //           />
//           //         </div>
//           //         <div className="w-full ">
//           //           <Popover
//           //             content={guestPopoverContent}
//           //             trigger="click"
//           //             open={guestPopoverVisible}
//           //             onOpenChange={setGuestPopoverVisible}
//           //             placement="bottomRight"
//           //             overlayClassName="guest-popover"
//           //             getPopupContainer={(trigger) => trigger.parentNode}
//           //           >
//           //             <Input
//           //               ref={guestInputRef}
//           //               placeholder="Add guests"
//           //               value={
//           //                 totalGuests > 0
//           //                   ? `${totalGuests} guest${
//           //                       totalGuests > 1 ? "s" : ""
//           //                     }`
//           //                   : ""
//           //               }
//           //               prefix={<UserOutlined className="text-gray-400" />}
//           //               className="h-12 border border-gray-300 cursor-pointer"
//           //               style={{ borderRadius: 0 }}
//           //               readOnly
//           //               onClick={() =>
//           //                 setGuestPopoverVisible(!guestPopoverVisible)
//           //               }
//           //             />
//           //           </Popover>
//           //         </div>
//           //       </div>
//           //     )}

//           //     <div className="">
//           //       <button className="w-full bg-yellow-500 text-white px-6 py-3 flex items-center justify-center gap-2  hover:bg-yellow-600 transition-colors duration-300 h-12 text-base font-medium">
//           //         Search <SearchOutlined />
//           //       </button>
//           //     </div>
//           //   </div>
//           // </div>
//           <div className="items-start gap-4 mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20">
//             {/* Tab Selector */}
//             <div className="flex gap-2 mb-4">
//               <button
//                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                   searchType === "destination"
//                     ? "bg-gray-100 text-gray-800 shadow-md"
//                     : "bg-transparent text-white hover:bg-white/10"
//                 }`}
//                 onClick={() => setSearchType("destination")}
//               >
//                 Destination
//               </button>
//               <div className="relative">
//                 <button
//                   className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
//                     searchType === "roadtrip"
//                       ? "bg-gray-100 text-gray-800 shadow-md"
//                       : "bg-transparent text-white hover:bg-white/10"
//                   }`}
//                   onClick={() => setSearchType("roadtrip")}
//                 >
//                   Roadtrip
//                 </button>
//                </div>
//             </div>

//             {/* Main Search Form */}
//             <div className="flex flex-col md:flex-row gap-4">
//               {searchType === "destination" ? (
//                 <div className="flex flex-col md:flex-row gap-4 flex-1">
//                   {/* Destination Search */}
//                   <div className="w-full">
//                     <Input
//                       placeholder="Search destinations"
//                       prefix={<EnvironmentOutlined className="text-gray-400" />}
//                       className="h-12 border border-gray-300"
//                       style={{ borderRadius: 0 }}
//                     />
//                   </div>
//                   <div className="w-full">
//                     <RangePicker
//                       format={dateFormat}
//                       placeholder={["Add dates", ""]}
//                       separator="–"
//                       suffixIcon={
//                         <CalendarOutlined className="text-gray-400" />
//                       }
//                       className="h-12 border border-gray-300 w-full"
//                       style={{ borderRadius: 0 }}
//                       getPopupContainer={(trigger) => trigger.parentNode}
//                       renderExtraFooter={() => (
//                         <div className="text-xs text-gray-500 p-2">
//                           Select check-in and check-out dates
//                         </div>
//                       )}
//                     />
//                   </div>
//                   <div className="w-full">
//                     <Popover
//                       content={guestPopoverContent}
//                       trigger="click"
//                       open={guestPopoverVisible}
//                       onOpenChange={setGuestPopoverVisible}
//                       placement="bottomRight"
//                       overlayClassName="guest-popover"
//                       getPopupContainer={(trigger) => trigger.parentNode}
//                     >
//                       <Input
//                         ref={guestInputRef}
//                         placeholder="Add guests"
//                         value={
//                           totalGuests > 0
//                             ? `${totalGuests} guest${
//                                 totalGuests > 1 ? "s" : ""
//                               }`
//                             : ""
//                         }
//                         prefix={<UserOutlined className="text-gray-400" />}
//                         className="h-12 border border-gray-300 cursor-pointer"
//                         style={{ borderRadius: 0 }}
//                         readOnly
//                         onClick={() =>
//                           setGuestPopoverVisible(!guestPopoverVisible)
//                         }
//                       />
//                     </Popover>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="flex flex-col md:flex-row gap-4 flex-1">
//                   {/* Roadtrip Search */}
//                   <div className="w-full">
//                     <Input
//                       placeholder="Starting location"
//                       prefix={<EnvironmentOutlined className="text-gray-400" />}
//                       className="h-12 border border-gray-300"
//                       style={{ borderRadius: 0 }}
//                     />
//                   </div>
//                   <div className="w-full">
//                     <Input
//                       placeholder="Where to?"
//                       prefix={<EnvironmentOutlined className="text-gray-400" />}
//                       className="h-12 border border-gray-300"
//                       style={{ borderRadius: 0 }}
//                     />
//                   </div>
//                   <div className="w-full">
//                     <Popover
//                       content={guestPopoverContent}
//                       trigger="click"
//                       open={guestPopoverVisible}
//                       onOpenChange={setGuestPopoverVisible}
//                       placement="bottomRight"
//                       overlayClassName="guest-popover"
//                       getPopupContainer={(trigger) => trigger.parentNode}
//                     >
//                       <Input
//                         ref={guestInputRef}
//                         placeholder="Add guests"
//                         value={
//                           totalGuests > 0
//                             ? `${totalGuests} guest${
//                                 totalGuests > 1 ? "s" : ""
//                               }`
//                             : ""
//                         }
//                         prefix={<UserOutlined className="text-gray-400" />}
//                         className="h-12 border border-gray-300 cursor-pointer"
//                         style={{ borderRadius: 0 }}
//                         readOnly
//                         onClick={() =>
//                           setGuestPopoverVisible(!guestPopoverVisible)
//                         }
//                       />
//                     </Popover>
//                   </div>
//                 </div>
//               )}

//               <div className="w-full md:w-auto">
//                 <button className="w-full bg-yellow-500 text-white px-6 py-3 flex items-center justify-center gap-2 hover:bg-yellow-600 transition-colors duration-300 h-12 text-base font-medium">
//                   Search <SearchOutlined />
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default SearchSection;
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Input, DatePicker, Breadcrumb, Popover } from "antd";
import {
  SearchOutlined,
  EnvironmentOutlined,
  UserOutlined,
  CalendarOutlined,
  MinusOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const { RangePicker } = DatePicker;
const mapKey = import.meta.env.VITE_MAP_KEY;
const SearchSection = ({ contact = false }) => {
  const [searchType, setSearchType] = useState("destination");
  const [isSticky, setIsSticky] = useState(false);
  const [guestPopoverVisible, setGuestPopoverVisible] = useState(false);
  const [guests, setGuests] = useState({
    adults: 0,
    children: 0,
    pets: 0,
  });

  // Map related states
  const [mapLoaded, setMapLoaded] = useState(false);
  const [zoom, setZoom] = useState(10);
  const [mapType, setMapType] = useState("terrain");
  const [locations, setLocations] = useState([
    { id: 1, name: "A Step Above RV Park", lat: 36.6259, lng: -93.6485 }, // Shell Knob, MO coordinates
    { id: 2, name: "Table Rock Lake", lat: 36.5962, lng: -93.5613 },
    { id: 3, name: "Roaring River State Park", lat: 36.5841, lng: -93.8358 },
  ]);

  const guestInputRef = useRef(null);
  const dateFormat = "MMM D";

  // Map container style
  const mapContainerStyle = {
    width: "100%",
    height: "400px",
    borderRadius: "8px",
    overflow: "hidden",
  };

  // Center on Shell Knob, MO (Table Rock Lake area)
  const center = {
    lat: 36.6259,
    lng: -93.6485,
  };

  // Calculate total guests for display
  const totalGuests =
    guests.adults + guests.children + (guests.pets > 0 ? 1 : 0);

  // Handle guest count changes
  const updateGuestCount = (type, increment) => {
    setGuests((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + increment),
    }));
  };

  // Format date range for display using Day.js
  const formatDateRange = (dates) => {
    if (!dates || dates.length !== 2) return "";
    return `${dayjs(dates[0]).format(dateFormat)} – ${dayjs(dates[1]).format(
      dateFormat
    )}`;
  };

  // Handle scroll for sticky behavior
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Callback when the map script is loaded
  const onLoad = useCallback(() => {
    setMapLoaded(true);
  }, []);

  // Function to handle map clicks (add a new marker)
  const handleMapClick = (event) => {
    const newLocation = {
      id: locations.length + 1,
      name: `New Location ${locations.length + 1}`,
      lat: event.latLng.lat(),
      lng: event.latLng.lng(),
    };
    setLocations([...locations, newLocation]);
  };

  // Function to handle marker drag event
  const handleMarkerDrag = (event, id) => {
    setLocations((prevLocations) =>
      prevLocations.map((loc) =>
        loc.id === id
          ? { ...loc, lat: event.latLng.lat(), lng: event.latLng.lng() }
          : loc
      )
    );
  };

  // Guest popover content
  const guestPopoverContent = (
    <div className="p-2 w-64">
      <div className="flex justify-between items-center py-2">
        <div>
          <div className="font-medium text-gray-800">ADULTS</div>
          <div className="text-sm text-gray-600">Ages 13 or above</div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              guests.adults > 0
                ? "border-gray-400 text-gray-600"
                : "border-gray-200 text-gray-300"
            }`}
            onClick={() => updateGuestCount("adults", -1)}
            disabled={guests.adults === 0}
          >
            <MinusOutlined />
          </button>
          <span className="w-4 text-center">{guests.adults}</span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
            onClick={() => updateGuestCount("adults", 1)}
          >
            <PlusOutlined />
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200 my-2"></div>

      <div className="flex justify-between items-center py-2">
        <div>
          <div className="font-medium text-gray-800">CHILDREN</div>
          <div className="text-sm text-gray-600">Ages 12 or below</div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              guests.children > 0
                ? "border-gray-400 text-gray-600"
                : "border-gray-200 text-gray-300"
            }`}
            onClick={() => updateGuestCount("children", -1)}
            disabled={guests.children === 0}
          >
            <MinusOutlined />
          </button>
          <span className="w-4 text-center">{guests.children}</span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
            onClick={() => updateGuestCount("children", 1)}
          >
            <PlusOutlined />
          </button>
        </div>
      </div>

      <div className="border-t border-gray-200 my-2"></div>

      <div className="flex justify-between items-center py-2">
        <div>
          <div className="font-medium text-gray-800">Any pets?</div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              guests.pets > 0
                ? "border-gray-400 text-gray-600"
                : "border-gray-200 text-gray-300"
            }`}
            onClick={() => updateGuestCount("pets", -1)}
            disabled={guests.pets === 0}
          >
            <MinusOutlined />
          </button>
          <span className="w-4 text-center">{guests.pets}</span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-400 text-gray-600"
            onClick={() => updateGuestCount("pets", 1)}
          >
            <PlusOutlined />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={` z-50 w-full py-4 shadow-lg bg-cover bg-center`}
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1515876305430-f06edab8282a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>

      {/* Content */}
      <div className="relative z-10 px-4 md:px-8 max-w-[1330px] mx-auto">
        {contact ? (
          /* Contact Page Breadcrumb */
          <div className="flex flex-col md:flex-row items-start gap-4 max-w-6xl mx-auto bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20">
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
          <div className="items-start gap-4 mx-auto">
            {/* Tab Selector */}{" "}
            <div className="md:sticky top-18 z-[999]  bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20 ">
              {" "}
              <div className="flex gap-2 mb-4 ">
                <button
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    searchType === "destination"
                      ? "bg-gray-100 text-gray-800 shadow-md"
                      : "bg-transparent text-white hover:bg-white/10"
                  }`}
                  onClick={() => setSearchType("destination")}
                >
                  Destination
                </button>
                <div className="relative">
                  <button
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      searchType === "roadtrip"
                        ? "bg-gray-100 text-gray-800 shadow-md"
                        : "bg-transparent text-white hover:bg-white/10"
                    }`}
                    onClick={() => setSearchType("roadtrip")}
                  >
                    Roadtrip
                  </button>
                </div>
              </div>
              {/* Main Search Form */}
              <div className="flex flex-col md:flex-row gap-4 ">
                {searchType === "destination" ? (
                  <div className="flex flex-col md:flex-row gap-4 flex-1">
                    {/* Destination Search */}
                    <div className="w-full">
                      <Input
                        placeholder="Search destinations"
                        prefix={
                          <EnvironmentOutlined className="text-gray-400" />
                        }
                        className="h-12 border border-gray-300"
                        style={{ borderRadius: 0 }}
                      />
                    </div>
                    <div className="w-full">
                      <RangePicker
                        format={dateFormat}
                        placeholder={["Add dates", ""]}
                        separator="–"
                        suffixIcon={
                          <CalendarOutlined className="text-gray-400" />
                        }
                        className="h-12 border border-gray-300 w-full"
                        style={{ borderRadius: 0 }}
                        getPopupContainer={(trigger) => trigger.parentNode}
                        renderExtraFooter={() => (
                          <div className="text-xs text-gray-500 p-2">
                            Select check-in and check-out dates
                          </div>
                        )}
                      />
                    </div>
                    <div className="w-full">
                      <Popover
                        content={guestPopoverContent}
                        trigger="click"
                        open={guestPopoverVisible}
                        onOpenChange={setGuestPopoverVisible}
                        placement="bottomRight"
                        overlayClassName="guest-popover"
                        getPopupContainer={(trigger) => trigger.parentNode}
                      >
                        <Input
                          ref={guestInputRef}
                          placeholder="Add guests"
                          value={
                            totalGuests > 0
                              ? `${totalGuests} guest${
                                  totalGuests > 1 ? "s" : ""
                                }`
                              : ""
                          }
                          prefix={<UserOutlined className="text-gray-400" />}
                          className="h-12 border border-gray-300 cursor-pointer"
                          style={{ borderRadius: 0 }}
                          readOnly
                          onClick={() =>
                            setGuestPopoverVisible(!guestPopoverVisible)
                          }
                        />
                      </Popover>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row gap-4 flex-1">
                    {/* Roadtrip Search */}
                    <div className="w-full">
                      <Input
                        placeholder="Starting location"
                        prefix={
                          <EnvironmentOutlined className="text-gray-400" />
                        }
                        className="h-12 border border-gray-300"
                        style={{ borderRadius: 0 }}
                      />
                    </div>
                    <div className="w-full">
                      <Input
                        placeholder="Where to?"
                        prefix={
                          <EnvironmentOutlined className="text-gray-400" />
                        }
                        className="h-12 border border-gray-300"
                        style={{ borderRadius: 0 }}
                      />
                    </div>
                    <div className="w-full">
                      <Popover
                        content={guestPopoverContent}
                        trigger="click"
                        open={guestPopoverVisible}
                        onOpenChange={setGuestPopoverVisible}
                        placement="bottomRight"
                        overlayClassName="guest-popover"
                        getPopupContainer={(trigger) => trigger.parentNode}
                      >
                        <Input
                          ref={guestInputRef}
                          placeholder="Add guests"
                          value={
                            totalGuests > 0
                              ? `${totalGuests} guest${
                                  totalGuests > 1 ? "s" : ""
                                }`
                              : ""
                          }
                          prefix={<UserOutlined className="text-gray-400" />}
                          className="h-12 border border-gray-300 cursor-pointer"
                          style={{ borderRadius: 0 }}
                          readOnly
                          onClick={() =>
                            setGuestPopoverVisible(!guestPopoverVisible)
                          }
                        />
                      </Popover>
                    </div>
                  </div>
                )}

                <div className="w-full md:w-auto">
                  <button className="w-full bg-yellow-500 text-white px-6 py-3 flex items-center justify-center gap-2 hover:bg-yellow-600 transition-colors duration-300 h-12 text-base font-medium">
                    Search <SearchOutlined />
                  </button>
                </div>
              </div>
            </div>
            {/* Map Section */}
            <div className=" mt-6 bg-white/10 backdrop-blur-lg p-4 shadow-xl border border-white/20 ">
              <h3 className="text-white text-lg font-medium mb-3">
                Explore Our Location
              </h3>
              <LoadScript googleMapsApiKey={mapKey} onLoad={onLoad}>
                {mapLoaded ? (
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={center}
                    zoom={zoom}
                    mapTypeId={mapType}
                    options={{
                      streetViewControl: false,
                      fullscreenControl: true,
                      zoomControl: true,
                      mapTypeControl: true,
                      draggableCursor: "pointer",
                    }}
                    onClick={handleMapClick}
                  >
                    {locations.map((location) => (
                      <Marker
                        key={location.id}
                        position={{ lat: location.lat, lng: location.lng }}
                        title={location.name}
                        draggable={true}
                        onDragEnd={(event) =>
                          handleMarkerDrag(event, location.id)
                        }
                        icon={{
                          url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
                        }}
                      />
                    ))}
                  </GoogleMap>
                ) : (
                  <div className="w-full h-[400px] bg-gray-200 rounded-lg flex items-center justify-center shadow-lg">
                    <p className="text-gray-600">Map is loading...</p>
                  </div>
                )}
              </LoadScript>
              <div className="flex justify-between mt-3">
                <div className="flex gap-2">
                  <button
                    className={`px-3 py-1 text-xs rounded ${
                      mapType === "roadmap"
                        ? "bg-yellow-500 text-white"
                        : "bg-white/50 text-gray-800"
                    }`}
                    onClick={() => setMapType("roadmap")}
                  >
                    Road
                  </button>
                  <button
                    className={`px-3 py-1 text-xs rounded ${
                      mapType === "satellite"
                        ? "bg-yellow-500 text-white"
                        : "bg-white/50 text-gray-800"
                    }`}
                    onClick={() => setMapType("satellite")}
                  >
                    Satellite
                  </button>
                  <button
                    className={`px-3 py-1 text-xs rounded ${
                      mapType === "terrain"
                        ? "bg-yellow-500 text-white"
                        : "bg-white/50 text-gray-800"
                    }`}
                    onClick={() => setMapType("terrain")}
                  >
                    Terrain
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 text-xs rounded bg-white/50 text-gray-800"
                    onClick={() => setZoom(Math.min(zoom + 1, 20))}
                  >
                    Zoom +
                  </button>
                  <button
                    className="px-3 py-1 text-xs rounded bg-white/50 text-gray-800"
                    onClick={() => setZoom(Math.max(zoom - 1, 1))}
                  >
                    Zoom -
                  </button>
                </div>
              </div>
              <div className="mt-3 text-white/80 text-sm">
                <p>
                  Click on the map to add a marker. Drag markers to reposition
                  them.
                </p>
                <p className="mt-1">
                  Find A Step Above RV Park and nearby attractions in Shell
                  Knob, MO.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchSection;
