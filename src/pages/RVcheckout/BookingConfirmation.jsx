import { CiCircleCheck } from "react-icons/ci";
import { Navigate, useLocation } from "react-router-dom";

const BookingConfirmation = () => {
  const location = useLocation();
  const bookingDetails = location?.state;
  console.log(bookingDetails, "bookingDetails");

  if (!bookingDetails) {
    return <Navigate to={"/"} replace />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <CiCircleCheck className="text-green-500 w-16 h-16 mx-auto mb-4" />
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Payment Successful!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your booking. A confirmation email has been sent to{" "}
          <span className="font-medium text-gray-800">
            {bookingDetails?.email || "your email"}
          </span>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left text-sm bg-gray-50 p-4 rounded-md border space-y-2 mb-4">
          <p>
            <span className="font-semibold">Campsite:</span>{" "}
            {bookingDetails?.title}
          </p>
          <p>
            <span className="font-semibold">Description:</span>{" "}
            {bookingDetails?.description}
          </p>
          <p>
            <span className="font-semibold">Address:</span>{" "}
            {bookingDetails?.address}
          </p>
          <p>
            <span className="font-semibold">Type:</span> {bookingDetails?.type}
          </p>
          <p>
            <span className="font-semibold">Price per night:</span> $
            {bookingDetails?.price}
          </p>
          <p>
            <span className="font-semibold">Guests:</span>{" "}
            {bookingDetails?.numberOfGuests}
          </p>
          <p>
            <span className="font-semibold">Vehicle Type:</span>{" "}
            {bookingDetails?.RVVehicleType || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Vehicle Length:</span>{" "}
            {bookingDetails?.vehicleLength || "N/A"}
          </p>
          <p>
            <span className="font-semibold">Special Requests:</span>{" "}
            {bookingDetails?.specialRequests || "None"}
          </p>
          <p>
            <span className="font-semibold">Check-in Date:</span>{" "}
            {new Date(bookingDetails?.checkInDate?.$d).toLocaleDateString()}
          </p>
          <p>
            <span className="font-semibold">Check-out Date:</span>{" "}
            {new Date(bookingDetails?.checkOutDate?.$d).toLocaleDateString()}
          </p>
          <p>
            <span className="font-semibold">Total Price:</span> $
            {bookingDetails?.totalPrice}
          </p>

          <hr className="my-3" />

          <p>
            <span className="font-semibold">Name:</span> {bookingDetails?.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span>{" "}
            {bookingDetails?.email}
          </p>
          <p>
            <span className="font-semibold">Phone:</span>{" "}
            {bookingDetails?.phone}
          </p>

          <hr className="my-3" />

          <p>
            <span className="font-semibold">Payment ID:</span>{" "}
            {bookingDetails?.paymentId}
          </p>
          <p>
            <span className="font-semibold">Payment Method ID:</span>{" "}
            {bookingDetails?.paymentMethod}
          </p>
          <p>
            <span className="font-semibold">Payment Status:</span>{" "}
            {bookingDetails?.paymentStatus}
          </p>
          <p>
            <span className="font-semibold">Payment Amount:</span> $
            {(bookingDetails?.paymentAmount / 100).toFixed(2)}
          </p>
          <p>
            <span className="font-semibold">Payment Date:</span>{" "}
            {bookingDetails?.paymentDate}
          </p>
        </div>

        <a
          href="/"
          className="inline-block mt-4 bg-yellow-500 hover:bg-yellow-600 transition-colors text-white py-2 px-6 rounded-lg"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
};

export default BookingConfirmation;
