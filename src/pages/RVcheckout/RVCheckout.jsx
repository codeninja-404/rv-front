import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { DatePicker, Form, Input, Select } from "antd";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const stripePromise = loadStripe(
  "pk_test_51QjEaORwzHJ1AVd9uXyUqnxzGJoL5mUNVS8ckNggL2PLS83DqJM5bYGTFmRmHIp8yxeKnHIzq05RZjbDr0TEjvu1009tnOjipe"
);

const { Option } = Select;
const { TextArea } = Input;

const CheckoutForm = ({ campsite, formData, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  // const handlePayment = async (e) => {
  //   e.preventDefault();
  //   if (!stripe || !elements) return;

  //   setProcessing(true);
  //   setError(null);

  //   try {
  //     const nights = Math.ceil(
  //       dayjs(formData.checkOut).diff(dayjs(formData.checkIn), "day")
  //     );
  //     const pricePerNight = parseFloat(
  //       campsite.price.replace("$", "").split(" ")[0]
  //     );
  //     const totalAmount = nights * pricePerNight * 100;

  //     const response = await fetch(
  //       "http://localhost:5000/api/create-payment-intent",
  //       {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           name: "name",
  //           email: "email",
  //           phone: "phone",
  //           checkInDate: "2025-04-03",
  //           checkOutDate: "2025-04-04",
  //           numberOfGuests: 1,
  //           RVVehicleType: "motorhome",
  //           vehicleLength: 10,
  //           specialRequests: "specialRequests",
  //           title: "title",
  //           address: "address",
  //           description: "description",
  //           location: "location",
  //           price: 52,
  //           totalPrice: 52,
  //           cardNumber: "4242424242424242",
  //           cardExpiry: "04/2025",
  //           cardCVC: "123",
  //         }),
  //       }
  //     );

  //     const res = await response.json();
  //     console.log(res?.clientSecret, "res?.clientSecret");
  //     if (res?.success) {
  //       const result = await stripe.confirmCardPayment(res?.clientSecret, {
  //         payment_method: {
  //           card: elements.getElement(CardElement),
  //           billing_details: {
  //             name: formData.fullName,
  //             email: formData.email,
  //             phone: formData.phone,
  //           },
  //         },
  //       });

  //       console.log(result, "result");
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

  //         const bookingResponse = await fetch(
  //           "http://localhost:5000/api/create-booking",
  //           {
  //             method: "POST",
  //             headers: { "Content-Type": "application/json" },
  //             body: JSON.stringify({
  //               name: "name",
  //               email: "email",
  //               phone: "phone",
  //               checkInDate: "2025-04-03",
  //               checkOutDate: "2025-04-04",
  //               numberOfGuests: 1,
  //               RVVehicleType: "motorhome",
  //               vehicleLength: 10,
  //               specialRequests: "specialRequests",
  //               title: "title",
  //               address: "address",
  //               description: "description",
  //               location: "location",
  //               price: 52,
  //               totalPrice: 52,
  //               cardNumber: "4242424242424242",
  //               cardExpiry: "04/2025",
  //               cardCVC: "123",
  //               paymentId: result.paymentIntent.id,
  //               paymentMethod: result.paymentIntent.payment_method,
  //               paymentStatus: result.paymentIntent.status,
  //               paymentAmount: result.paymentIntent.amount,
  //               paymentDate: new Date().toLocaleDateString(),
  //             }),
  //           }
  //         );

  //         const bookingRes = await bookingResponse.json();

  //         if (bookingRes?.success) {
  //           navigate("/booking-confirmation");
  //         } else {
  //           setError("An error occurred during booking processing");
  //         }
  //       }
  //     } else {
  //       setError("An error occurred during payment processing");
  //     }
  //   } catch (err) {
  //     setError(err?.message || "An error occurred during payment processing");
  //   } finally {
  //     setProcessing(false);
  //   }
  // };

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError(null);

    try {
      // Calculate the number of nights and total amount
      const nights = Math.ceil(
        dayjs(formData.checkOut).diff(dayjs(formData.checkIn), "day")
      );
      const pricePerNight = parseFloat(
        campsite.price.replace("$", "").split(" ")[0]
      );
      const totalAmount = nights * pricePerNight * 100; // Convert to cents

      // Create Payment Intent on the backend
      const response = await fetch(
        "http://localhost:5000/api/create-payment-intent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            totalPrice: 52,
            cardNumber: "4242424242424242",
            cardExpiry: "04/2025",
            cardCVC: "123",
          }),
        }
      );

      const res = await response.json();
      if (!res?.success) throw new Error("Payment intent creation failed");

      // Confirm Card Payment
      const result = await stripe.confirmCardPayment(res?.clientSecret, {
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
        throw new Error(result.error.message);
      }

      if (result.paymentIntent.status === "succeeded") {
        // Send booking details to backend
        const bookingResponse = await fetch(
          "http://localhost:5000/api/create-booking",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: formData.fullName || "name",
              email: formData.email || "email",
              phone: formData.phone || "phone",
              checkInDate: formData.checkIn || "2025-04-03",
              checkOutDate: formData.checkOut || "2025-04-04",
              numberOfGuests: formData.numberOfGuests || 1,
              RVVehicleType: formData.RVVehicleType || "motorhome",
              vehicleLength: formData.vehicleLength || 10,
              specialRequests: formData.specialRequests || "requests",
              type: campsite.type || "type",
              title: campsite.title || "title",
              address: campsite.address || "address",
              description: campsite.description || "description",
              location: campsite.location || "location",
              price: pricePerNight || 52,
              totalPrice: totalAmount / 100 || 52,
              cardNumber: "4242424242424242",
              cardExpiry: "04/2025",
              cardCVC: "123",
              paymentId: result.paymentIntent.id,
              paymentMethod: result.paymentIntent.payment_method,
              paymentStatus: result.paymentIntent.status,
              paymentAmount: result.paymentIntent.amount / 100, // Convert back to dollars
              paymentDate: new Date().toISOString(),
            }),
          }
        );

        const bookingRes = await bookingResponse.json();
        if (!bookingRes?.success) throw new Error("Booking creation failed");

        // Navigate to booking confirmation page
        navigate("/booking-confirmation");
      }
    } catch (err) {
      setError(err.message || "An error occurred during payment processing");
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
    title: "Not Found",
    price: "$0 / per night",
    description: "",
    location: "",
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
          {/* Booking Form */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b border-gray-300 pb-2">
              Booking Information
            </h2>
            <Form
              form={form}
              layout="vertical"
              onValuesChange={onValuesChange}
              initialValues={{
                guests: 1,
              }}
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

          {/* Booking Summary */}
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
