// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { loadStripe } from "@stripe/stripe-js";
// import {
//   Elements,
//   CardElement,
//   useStripe,
//   useElements,
// } from "@stripe/react-stripe-js";
// import { Form, Input, DatePicker, Select, Button } from "antd";
// import dayjs from "dayjs";

// const stripePromise = loadStripe("pk_test_your_publishable_key_here");

// const { Option } = Select;
// const { TextArea } = Input;

// const CheckoutForm = ({ campsite, formData, onSuccess }) => {
//   const stripe = useStripe();
//   const elements = useElements();
//   const [error, setError] = useState(null);
//   const [processing, setProcessing] = useState(false);
//   const navigate = useNavigate();

//   const handlePayment = async (e) => {
//     e.preventDefault();
//     if (!stripe || !elements) return;

//     setProcessing(true);
//     setError(null);

//     try {
//       const nights = Math.ceil(
//         dayjs(formData.checkOut).diff(dayjs(formData.checkIn), "day")
//       );
//       const pricePerNight = parseFloat(
//         campsite.price.replace("$", "").split(" ")[0]
//       );
//       const totalAmount = nights * pricePerNight * 100;

//       const response = await fetch("/api/create-payment-intent", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ amount: totalAmount, currency: "usd" }),
//       });

//       const { clientSecret } = await response.json();

//       const result = await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card: elements.getElement(CardElement),
//           billing_details: {
//             name: formData.fullName,
//             email: formData.email,
//             phone: formData.phone,
//           },
//         },
//       });

//       if (result.error) {
//         setError(result.error.message);
//       } else if (result.paymentIntent.status === "succeeded") {
//         onSuccess({
//           ...formData,
//           campsite,
//           paymentId: result.paymentIntent.id,
//           total: totalAmount / 100,
//           nights,
//         });
//         navigate("/booking-confirmation");
//       }
//     } catch (err) {
//       setError("An error occurred during payment processing");
//     } finally {
//       setProcessing(false);
//     }
//   };

//   return (
//     <form onSubmit={handlePayment} className="space-y-4">
//       <div className="bg-gray-100 p-4 border border-gray-300">
//         <h3 className="text-lg font-semibold text-gray-800 mb-2">
//           Payment Details
//         </h3>
//         <CardElement
//           options={{
//             style: {
//               base: {
//                 fontSize: "16px",
//                 color: "#333",
//                 "::placeholder": { color: "#999" },
//               },
//               invalid: { color: "#dc2626" },
//             },
//           }}
//           className="p-2 bg-white border border-gray-300"
//         />
//       </div>
//       {error && (
//         <div className="text-red-600 text-sm bg-red-50 p-2 border border-red-200">
//           {error}
//         </div>
//       )}
//       <button
//         type="primary"
//         htmlType="submit"
//         disabled={!stripe || processing}
//         loading={processing}
//         block
//         className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 font-medium border border-yellow-600 hover:bg-yellow-600 transition-colors duration-200"
//       >
//         {processing ? "Processing..." : "Confirm Payment"}
//       </button>
//     </form>
//   );
// };

// const RVCheckout = ({ campsites = [] }) => {
//   const { id } = useParams();
//   const campsite = campsites.find((c) => c.id === parseInt(id)) || {
//     title: "Not Found",
//     price: "$0 / per night",
//     description: "",
//     location: "",
//   };

//   const [form] = Form.useForm();
//   const [total, setTotal] = useState(0);

//   useEffect(() => {
//     const values = form.getFieldsValue();
//     if (values.checkIn && values.checkOut) {
//       const nights = Math.ceil(
//         dayjs(values.checkOut).diff(dayjs(values.checkIn), "day")
//       );
//       const pricePerNight = parseFloat(
//         campsite.price.replace("$", "").split(" ")[0]
//       );
//       setTotal(nights > 0 ? nights * pricePerNight : 0);
//     }
//   }, [form, campsite.price]);

//   const handleBookingSuccess = (bookingDetails) => {
//     console.log("Booking successful:", bookingDetails);
//   };

//   const onValuesChange = (_, allValues) => {
//     if (allValues.checkIn && allValues.checkOut) {
//       const nights = Math.ceil(
//         dayjs(allValues.checkOut).diff(dayjs(allValues.checkIn), "day")
//       );
//       const pricePerNight = parseFloat(
//         campsite.price.replace("$", "").split(" ")[0]
//       );
//       setTotal(nights > 0 ? nights * pricePerNight : 0);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto bg-white border border-gray-300 shadow-sm">
//         <div className="bg-yellow-500 p-4 border-b border-yellow-600">
//           <h1 className="text-2xl font-bold text-white">
//             Checkout - {campsite.title}
//           </h1>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
//           {/* Booking Form */}
//           <div className="space-y-4">
//             <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2">
//               Booking Information
//             </h2>
//             <Form
//               form={form}
//               layout="vertical"
//               onValuesChange={onValuesChange}
//               initialValues={{
//                 guests: 1,
//               }}
//             >
//               <Form.Item
//                 name="fullName"
//                 label="Full Name"
//                 rules={[
//                   { required: true, message: "Please enter your full name" },
//                 ]}
//               >
//                 <Input placeholder="John Doe" />
//               </Form.Item>

//               <div className="grid grid-cols-2 gap-4">
//                 <Form.Item
//                   name="email"
//                   label="Email"
//                   rules={[
//                     { required: true, message: "Please enter your email" },
//                     { type: "email", message: "Please enter a valid email" },
//                   ]}
//                 >
//                   <Input placeholder="john@example.com" />
//                 </Form.Item>

//                 <Form.Item
//                   name="phone"
//                   label="Phone"
//                   rules={[
//                     {
//                       required: true,
//                       message: "Please enter your phone number",
//                     },
//                   ]}
//                 >
//                   <Input placeholder="+1 (555) 123-4567" />
//                 </Form.Item>
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <Form.Item
//                   name="checkIn"
//                   label="Check-in Date"
//                   rules={[
//                     { required: true, message: "Please select check-in date" },
//                   ]}
//                 >
//                   <DatePicker
//                     format="YYYY-MM-DD"
//                     disabledDate={(current) =>
//                       current && current < dayjs().startOf("day")
//                     }
//                     className="w-full"
//                   />
//                 </Form.Item>

//                 <Form.Item
//                   name="checkOut"
//                   label="Check-out Date"
//                   rules={[
//                     { required: true, message: "Please select check-out date" },
//                   ]}
//                   dependencies={["checkIn"]}
//                 >
//                   <DatePicker
//                     format="YYYY-MM-DD"
//                     disabledDate={(current) => {
//                       const checkIn = form.getFieldValue("checkIn");
//                       return (
//                         current &&
//                         (current < dayjs().startOf("day") ||
//                           (checkIn && current <= checkIn))
//                       );
//                     }}
//                     className="w-full"
//                   />
//                 </Form.Item>
//               </div>

//               <Form.Item
//                 name="guests"
//                 label="Number of Guests"
//                 rules={[
//                   { required: true, message: "Please enter number of guests" },
//                 ]}
//               >
//                 <Input type="number" min={1} max={6} className="w-full" />
//               </Form.Item>

//               <Form.Item name="vehicleType" label="RV Vehicle Type">
//                 <Select placeholder="Select vehicle type">
//                   <Option value="motorhome">Motorhome</Option>
//                   <Option value="travel-trailer">Travel Trailer</Option>
//                   <Option value="fifth-wheel">Fifth Wheel</Option>
//                   <Option value="camper-van">Camper Van</Option>
//                 </Select>
//               </Form.Item>

//               <Form.Item name="vehicleLength" label="Vehicle Length (ft)">
//                 <Input type="number" min={0} className="w-full" />
//               </Form.Item>

//               <Form.Item name="specialRequests" label="Special Requests">
//                 <TextArea
//                   rows={3}
//                   placeholder="Any special requirements or notes"
//                 />
//               </Form.Item>
//             </Form>
//           </div>

//           {/* Booking Summary */}
//           <div className="space-y-4">
//             <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2">
//               Booking Summary
//             </h2>
//             <div className="bg-gray-100 p-4 border border-gray-300">
//               <div className="space-y-3">
//                 <div>
//                   <h3 className="text-lg font-medium text-gray-800">
//                     {campsite.title}
//                   </h3>
//                   <p className="text-sm text-gray-600">{campsite.location}</p>
//                   <p className="text-sm text-gray-600">
//                     {campsite.description}
//                   </p>
//                 </div>

//                 <div className="border-t border-gray-300 pt-3">
//                   <div className="flex justify-between text-gray-700">
//                     <span>Price per night:</span>
//                     <span>{campsite.price}</span>
//                   </div>
//                   {form.getFieldValue("checkIn") &&
//                     form.getFieldValue("checkOut") && (
//                       <div className="flex justify-between text-gray-700 mt-2">
//                         <span>
//                           Nights (
//                           {Math.ceil(
//                             dayjs(form.getFieldValue("checkOut")).diff(
//                               dayjs(form.getFieldValue("checkIn")),
//                               "day"
//                             )
//                           )}
//                           ):
//                         </span>
//                         <span>${total.toFixed(2)}</span>
//                       </div>
//                     )}
//                 </div>

//                 <div className="border-t border-gray-300 pt-3">
//                   <div className="flex justify-between text-lg font-semibold text-gray-800">
//                     <span>Total:</span>
//                     <span className="text-yellow-600">${total.toFixed(2)}</span>
//                   </div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     Taxes and fees included
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-4">
//               <Elements stripe={stripePromise}>
//                 <CheckoutForm
//                   campsite={campsite}
//                   formData={form.getFieldsValue()}
//                   onSuccess={handleBookingSuccess}
//                 />
//               </Elements>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RVCheckout;
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Form, Input, DatePicker, Select, Button } from "antd";
import dayjs from "dayjs";

const stripePromise = loadStripe("pk_test_your_publishable_key_here");

const { Option } = Select;
const { TextArea } = Input;

const CheckoutForm = ({ campsite, formData, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    try {
      const nights = Math.ceil(
        dayjs(formData.checkOut).diff(dayjs(formData.checkIn), "day")
      );
      const pricePerNight = parseFloat(
        campsite.price.replace("$", "").split(" ")[0]
      );
      const totalAmount = nights * pricePerNight * 100;

      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: totalAmount, currency: "usd" }),
      });

      const { clientSecret } = await response.json();

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
          },
        },
      });

      if (result.error) {
        setError(result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        onSuccess({
          ...formData,
          campsite,
          paymentId: result.paymentIntent.id,
          total: totalAmount / 100,
          nights,
        });
        navigate("/booking-confirmation");
      }
    } catch (err) {
      setError("An error occurred during payment processing");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handlePayment} className="space-y-4">
      <div className="bg-gray-100 p-4 border border-gray-300">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Payment Details
        </h3>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#333",
                "::placeholder": { color: "#999" },
              },
              invalid: { color: "#dc2626" },
            },
          }}
          className="p-2 bg-white border border-gray-300"
        />
      </div>
      {error && (
        <div className="text-red-600 text-sm bg-red-50 p-2 border border-red-200">
          {error}
        </div>
      )}
      <button
        type="primary"
        htmlType="submit"
        disabled={!stripe || processing}
        loading={processing}
        block
        className="mt-4 w-full bg-yellow-500 text-white px-4 py-2 font-medium border border-yellow-600 hover:bg-yellow-600 transition-colors duration-200"
      >
        {processing ? "Processing..." : "Confirm Payment"}
      </button>
    </form>
  );
};

const RVCheckout = ({ campsites = [] }) => {
  const { id } = useParams();
  const campsite = campsites.find((c) => c.id === parseInt(id)) || {
    title: "A Step Above RV Park",
    price: "$55 / per night",
    description:
      "A premier RV camping experience near Table Rock Lake in Shell Knob, MO.",
    location: "Shell Knob, MO",
    proximity: [
      "Table Rock Lake: 2 miles",
      "Silver Dollar City: 15 miles",
      "Shell Knob Bridge: 1 mile",
    ],
  };

  const [form] = Form.useForm();
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const values = form.getFieldsValue();
    if (values.checkIn && values.checkOut) {
      const nights = Math.ceil(
        dayjs(values.checkOut).diff(dayjs(values.checkIn), "day")
      );
      const pricePerNight = parseFloat(
        campsite.price.replace("$", "").split(" ")[0]
      );
      setTotal(nights > 0 ? nights * pricePerNight : 0);
    }
  }, [form, campsite.price]);

  const handleBookingSuccess = (bookingDetails) => {
    console.log("Booking successful:", bookingDetails);
  };

  const onValuesChange = (_, allValues) => {
    if (allValues.checkIn && allValues.checkOut) {
      const nights = Math.ceil(
        dayjs(allValues.checkOut).diff(dayjs(allValues.checkIn), "day")
      );
      const pricePerNight = parseFloat(
        campsite.price.replace("$", "").split(" ")[0]
      );
      setTotal(nights > 0 ? nights * pricePerNight : 0);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white border border-gray-300 shadow-sm">
        <div className="bg-yellow-500 p-4 border-b border-yellow-600">
          <h1 className="text-2xl font-bold text-white">
            Checkout - {campsite.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2">
              Booking Information
            </h2>
            <Form
              form={form}
              layout="vertical"
              onValuesChange={onValuesChange}
              initialValues={{ guests: 1 }}
            >
              <Form.Item
                name="fullName"
                label="Full Name"
                rules={[
                  { required: true, message: "Please enter your full name" },
                ]}
              >
                <Input placeholder="John Doe" />
              </Form.Item>

              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input placeholder="john@example.com" />
                </Form.Item>

                <Form.Item
                  name="phone"
                  label="Phone"
                  rules={[
                    {
                      required: true,
                      message: "Please enter your phone number",
                    },
                  ]}
                >
                  <Input placeholder="+1 (555) 123-4567" />
                </Form.Item>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  name="checkIn"
                  label="Check-in Date"
                  rules={[
                    { required: true, message: "Please select check-in date" },
                  ]}
                >
                  <DatePicker
                    format="YYYY-MM-DD"
                    disabledDate={(current) =>
                      current && current < dayjs().startOf("day")
                    }
                    className="w-full"
                  />
                </Form.Item>

                <Form.Item
                  name="checkOut"
                  label="Check-out Date"
                  rules={[
                    { required: true, message: "Please select check-out date" },
                  ]}
                  dependencies={["checkIn"]}
                >
                  <DatePicker
                    format="YYYY-MM-DD"
                    disabledDate={(current) => {
                      const checkIn = form.getFieldValue("checkIn");
                      return (
                        current &&
                        (current < dayjs().startOf("day") ||
                          (checkIn && current <= checkIn))
                      );
                    }}
                    className="w-full"
                  />
                </Form.Item>
              </div>

              <Form.Item
                name="guests"
                label="Number of Guests"
                rules={[
                  { required: true, message: "Please enter number of guests" },
                ]}
              >
                <Input type="number" min={1} max={6} className="w-full" />
              </Form.Item>

              <Form.Item name="vehicleType" label="RV Vehicle Type">
                <Select placeholder="Select vehicle type">
                  <Option value="motorhome">Motorhome</Option>
                  <Option value="travel-trailer">Travel Trailer</Option>
                  <Option value="fifth-wheel">Fifth Wheel</Option>
                  <Option value="camper-van">Camper Van</Option>
                </Select>
              </Form.Item>

              <Form.Item name="vehicleLength" label="Vehicle Length (ft)">
                <Input type="number" min={0} className="w-full" />
              </Form.Item>

              <Form.Item name="specialRequests" label="Special Requests">
                <TextArea
                  rows={3}
                  placeholder="Any special requirements or notes"
                />
              </Form.Item>
            </Form>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2">
              Booking Summary
            </h2>
            <div className="bg-gray-100 p-4 border border-gray-300">
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-medium text-gray-800">
                    {campsite.title}
                  </h3>
                  <p className="text-sm text-gray-600">{campsite.location}</p>
                  <p className="text-sm text-gray-600">
                    {campsite.description}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Nearby: {campsite.proximity.join(", ")}
                  </p>
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between text-gray-700">
                    <span>Price per night:</span>
                    <span>{campsite.price}</span>
                  </div>
                  {form.getFieldValue("checkIn") &&
                    form.getFieldValue("checkOut") && (
                      <div className="flex justify-between text-gray-700 mt-2">
                        <span>
                          Nights (
                          {Math.ceil(
                            dayjs(form.getFieldValue("checkOut")).diff(
                              dayjs(form.getFieldValue("checkIn")),
                              "day"
                            )
                          )}
                          ):
                        </span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    )}
                </div>

                <div className="border-t border-gray-300 pt-3">
                  <div className="flex justify-between text-lg font-semibold text-gray-800">
                    <span>Total:</span>
                    <span className="text-yellow-600">${total.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Taxes and fees included
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <Elements stripe={stripePromise}>
                <CheckoutForm
                  campsite={campsite}
                  formData={form.getFieldsValue()}
                  onSuccess={handleBookingSuccess}
                />
              </Elements>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RVCheckout;
